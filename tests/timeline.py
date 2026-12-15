"""Browser integration tests for the Hayyo-style timeline and local media."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

URL = (Path(__file__).resolve().parents[1] / 'index.html').as_uri()


def run(browser):
    page = browser.new_page(viewport={'width': 390, 'height': 844}, has_touch=True)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_default_timeout(5000)
    page.goto(URL)

    def tap(label, exact=True):
        page.get_by_role('button', name=label, exact=exact).first.tap()

    def read(key):
        return page.evaluate("(key)=>JSON.parse(localStorage.getItem('oasis-'+key))", key)

    def card(key):
        return page.locator(f'main [data-post="{key}"]')

    tap('直接登录', False)
    tap('Google', False)
    tap('广场')
    tap('关注浅夏')
    expect(page.get_by_role('button', name='关注浅夏')).to_have_count(0)
    tap('关注')
    expect(card('coast')).to_have_count(1)
    expect(card('letter')).to_have_count(1)
    tap('纯文字')
    tap('展开')
    expect(page.get_by_role('button', name='收起')).to_have_attribute('aria-expanded', 'true')
    tap('收起')
    tap('全部')
    tap('第 2 张图片')
    tap('下一张')
    expect(page.locator('.gallery>small')).to_have_text('3 / 3')
    tap('共鸣贝壳 128')
    tap('返回')
    expect(card('coast').locator('.shell-action')).to_have_attribute('aria-pressed','true')
    tap('播放视频，时长',False)
    tap('留一句纸条',False)
    tap('关闭')
    expect(page.get_by_role('button',name='播放视频',exact=True)).to_be_visible()
    tap('返回')
    tap('筛选话题 随手拍')
    expect(page.locator('.post-page .sq-card')).to_have_count(2)
    before = page.locator('main .sq-scroll').evaluate('e=>e.scrollTop')
    tap('发布')
    expect(page.locator('.setting-row').first).to_contain_text('摄影分享')
    expect(page.get_by_role('button', name='发布到广场')).to_be_disabled()
    tap('关闭发布台')
    tap('清除话题筛选')
    assert abs(page.locator('main .sq-scroll').evaluate('e=>e.scrollTop')-before) < 2
    tap('筛选话题 夏日限定')
    tap('发布')
    expect(page.locator('.setting-row').first).to_contain_text('添加话题')
    tap('关闭发布台')
    tap('清除话题筛选')
    print('Passed format filters, shared follow state, gallery, video pause, topic aliases and scroll restoration.',flush=True)

    tap('互动消息',False)
    page.locator('.sq-events button').last.tap()
    expect(page.locator('.located')).to_contain_text('月光')
    tap('举报评论',False)
    page.get_by_text('诈骗',exact=True).tap()
    tap('提交举报')
    expect(page.locator('.notes-list')).to_be_visible()
    tap('关闭')
    tap('返回')
    tap('返回')
    card('coast').locator('.post-more').tap()
    tap('举报帖子')
    page.get_by_text('其他',exact=True).tap()
    tap('提交举报')
    assert len(read('reports')) == 2
    card('coast').locator('.post-more').tap()
    tap('拉黑此帖')
    expect(card('coast')).to_have_count(0)
    expect(card('letter')).to_have_count(1)
    assert '浅夏' in read('following')
    print('Passed activity links, comment targeting, reporting and per-post hiding.',flush=True)

    tap('发布')
    tap('选择素材')
    with page.expect_file_chooser() as fc:
        tap('图片 ·',False)
    png=page.screenshot()
    fc.value.set_files([{'name':f'{i}.png','mimeType':'image/png','buffer':png} for i in range(7)])
    expect(page.locator('.asset-list>div')).to_have_count(7)
    tap('预览素材 3')
    tap('关闭')
    tap('添加话题')
    tap('# 城市漫步')
    tap('谁可以看', False)
    tap('仅自己可见',False)
    tap('发布到广场')
    expect(page.locator('main .sq-card').first.locator('img')).to_have_count(7)
    post=read('posts')[0]
    assert post['topicId']=='walk' and post['visibleTo']==[] and post['audience']=='private'
    tap('发布')
    page.get_by_label('正文').fill('第二条')
    expect(page.get_by_role('button',name='发布到广场')).to_be_disabled()
    tap('关闭发布台')
    tap('放弃编辑')
    page.reload()
    tap('广场')
    target=card(post['id'])
    expect(target.locator('img').first).to_have_js_property('naturalWidth',390)
    target.locator('.shell-action').tap()
    target.locator('.post-more').tap()
    tap('修改可见范围')
    tap('全部海域可见', False)
    assert read('posts')[0]['visibleTo']
    expect(target.locator('.shell-action')).to_have_attribute('aria-pressed','true')
    tap('ME')
    target.locator('.post-more').tap()
    tap('删除帖子')
    tap('确认删除')
    tap('广场')
    expect(target).to_have_count(0)
    assert not errors,errors
    print('Passed private media publishing, cooldown, offline reload, visibility and deletion across ME and Square.')


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='chrome',headless=True)
        try:
            run(browser)
        finally:
            browser.close()
