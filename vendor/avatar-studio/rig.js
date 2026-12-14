'use strict';

const FRAME = 1254;
const MESH = 480;
const sources = new Map();
const colorCache = new Map();
const meshCache = new Map();
const newSurface = (width,height = width) => Object.assign(document.createElement('canvas'),{width,height});
const getPart = (slot,id) => library[slot].find(part => part.id === id);
const tintRgb = hex => [1,3,5].map(start => parseInt(hex.slice(start,start + 2),16));
const clamp = value => Math.min(255,Math.max(0,value));
const pointMap = {
  female:{eyes:[[535,421],[719,418]], brows:[[541,360],[714,357]], center:630},
  male:{eyes:[[541,421],[721,421]], brows:[[542,373],[716,372]], center:629},
};

async function loadRigArt() {
  const results = await Promise.allSettled(Object.entries(studioArt).map(([key,url]) => new Promise((resolve,reject) => {
    const image = new Image();
    image.onload = () => { sources.set(key,prepareRigArt(key,image)); resolve(); };
    image.onerror = reject;
    image.src = url;
  })));
  const nape = prepareWavesNape();
  if (nape) sources.set('waves-nape',nape);
  for (const [head,key,top,bottom,width] of [
    ['waves','waves-head',190,650,59],
    ['short-wave','short-wave-head',190,650,59],
    ['hijab','female-head',460,820,79],
    ['shayla','shayla-complete',460,820,79],
    ['turban','turban-head',375,613,33],
  ]) {
    const front = sources.get(key);
    if (front) sources.set(head+'-lining',prepareSideSupport(front,top,bottom,width));
  }
  return results;
}
function path(ctx,outline,fill,stroke,width = 1) {
  const geometry = new Path2D(outline);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill(geometry);
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke(geometry);
  }
}
function ellipse(ctx,x,y,rx,ry,fill,stroke,width = 1,angle = 0) {
  ctx.beginPath();
  ctx.ellipse(x,y,rx,ry,angle,0,Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}
function linear(ctx,x,y,toX,toY,stops) {
  const color = ctx.createLinearGradient(x,y,toX,toY);
  stops.forEach(([at,value]) => color.addColorStop(at,value));
  return color;
}
function coloredLayer(name,adjust,kind) {
  const image = sources.get(name);
  if (!image || adjust.every(value => value === 0)) return image;
  const key = name + ':' + adjust.join(',') + ':' + kind;
  if (colorCache.has(key)) return colorCache.get(key);
  const surface = newSurface(kind === 'skin' ? MESH : 700);
  const ctx = surface.getContext('2d',{willReadFrequently:true});
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(image,0,0,surface.width,surface.height);
  const pixels = ctx.getImageData(0,0,surface.width,surface.height);
  const data = pixels.data;
  for (let index = 0; index < data.length; index += 4) {
    if (!data[index+3]) continue;
    const r = data[index], g = data[index+1], b = data[index+2];
    const warm = Math.max(0,Math.min(1, (r - b - 9) / 48));
    const fabric = Math.min(1,(r + g + b) / 175);
    const weight = kind === 'skin' ? .13 + .87 * warm
      : kind === 'shemagh' ? Math.max(0,(r - g - 10) / 140) : fabric;
    for (let channel = 0; channel < 3; channel++) {
      data[index + channel] = clamp(data[index + channel] + adjust[channel] * weight);
    }
  }
  ctx.putImageData(pixels,0,0);
  if (colorCache.size > 42) colorCache.delete(colorCache.keys().next().value);
  colorCache.set(key,surface);
  return surface;
}
function tintFabric(name,color,reference,kind = 'fabric') {
  const target = tintRgb(color);
  const neutral = tintRgb(reference);
  const adjust = target.map((value,index) => Math.round((value - neutral[index]) * .86));
  return coloredLayer(name,adjust,kind);
}
function drawArt(ctx,source) {
  if (source) ctx.drawImage(source,0,0,FRAME,FRAME);
}
function falloff(distance) {
  return distance >= 1 ? 0 : (1 - distance) ** 2;
}
const smoothUnit = value => {
  const t = Math.max(0,Math.min(1,value));
  return t * t * (3 - 2 * t);
};

// Mask the donor garment along the textile edge, including the loose Shayla tail.
const scarfHems = {
  'female-head':'M0 0H1254V868H980Q953 853 926 858C869 867 827 891 770 911C681 949 567 952 477 931C419 920 377 889 326 875Q275 852 244 858H0Z',
  'shayla-complete':'M0 0H1254V855H969C932 847 904 861 873 876C813 901 745 921 675 931C609 941 525 935 465 935C457 1012 445 1040 436 1086C425 1141 393 1206 371 1254H97C116 1156 142 1046 180 977Q197 938 220 914C199 899 175 887 144 887H0Z',
  'niqab-head':'M0 0H1254V855H1035C1001 858 964 867 929 887C890 910 853 944 807 972C750 1007 684 1026 623 1027C539 1027 446 1009 380 969C329 938 289 893 243 872Q222 855 194 865H0Z',
};
// Keep the picture only on the fabric or hair side of each registered outline.
const portraitMattes = {
  ...scarfHems,
  'crop-head':'M0 0H1254V400H864C844 403 833 410 824 416C807 377 810 337 790 300C771 266 742 250 699 249C676 257 650 249 627 244C606 241 586 247 562 254C529 264 513 280 486 289C458 300 450 326 439 354C432 376 433 400 427 421C416 415 408 405 388 400H0Z',
  'curly-fade-head':'M0 0H1254V367H863Q846 376 838 389C829 384 827 375 823 365C813 338 794 310 777 283C760 262 737 252 706 249C682 243 662 237 638 244C610 254 595 251 568 250C527 252 500 260 476 278C462 294 465 310 452 334C442 358 429 383 413 392Q401 380 386 369H0Z',
  'hamdaniya-head':'M0 0H1254V1254H0Z M331 480H442V623H331Z M770 550H811V615H770Z',
  'short-wave-head':'M0 0H1254V1254H0Z M485 644C491 664 482 686 470 715L457 738H516V644Z',
  'female-blazer-outfit':'M0 1180C24 1073 49 994 96 925C144 893 211 893 269 879C326 868 369 858 401 840C447 805 477 731 518 684C547 718 586 736 626 738C668 737 712 716 743 687C769 724 816 783 874 828C935 859 1029 875 1125 896C1164 903 1195 943 1207 985C1227 1042 1242 1111 1254 1171V1254H0Z',
  'female-kaftan-outfit':'M0 1170C23 1087 52 998 113 934C155 895 249 872 321 841C392 812 459 750 482 674C494 695 516 720 545 727Q585 740 626 746C694 738 752 712 774 666C798 724 817 763 856 793C928 844 1020 864 1108 899C1151 913 1182 946 1197 983C1225 1044 1246 1115 1254 1175V1254H0Z',
  'female-openAbaya-outfit':'M0 1180C18 1089 46 1001 101 932C145 890 247 870 331 838C419 810 471 766 511 676C530 710 566 731 628 743C689 732 730 708 749 675C784 760 833 806 901 835C980 863 1069 877 1122 907C1171 938 1196 996 1210 1042C1230 1094 1245 1149 1254 1184V1254H0Z',
  'female-capeAbaya-outfit':'M0 0H1254V1254H0Z M421 666H829V765H815C800 734 787 706 778 684C752 713 697 726 657 740Q641 748 629 778Q616 748 597 741C555 729 509 713 477 684C465 718 455 745 440 765H421Z',
  'female-collar':'M0 0H1254V1254H0Z M470 631H788V666H763C716 690 681 727 625 727C573 729 530 695 491 662H470Z',
  'female-knit-outfit':'M0 0H1254V1254H0Z M475 638H787V682H770L757 662C717 690 683 723 626 726C576 729 535 698 494 667L480 681H475Z',
  'male-bisht-outfit':'M0 0H1254V1254H0Z M469 695H783V727H773L758 722C734 766 698 793 627 798C563 803 506 769 487 722L475 727H469Z',
  'male-blazer-outfit':'M0 1165C21 1064 46 989 88 951C150 916 269 888 325 867C381 851 432 797 469 738C509 773 569 797 626 799C688 796 736 778 755 733C798 786 841 833 897 856C974 891 1094 919 1163 938C1210 953 1238 1035 1254 1128V1254H0Z',
  'male-coat-outfit':'M0 1130C19 1029 48 946 90 912C149 870 227 852 292 826C363 791 418 733 469 680C486 755 548 799 625 799C698 799 756 773 773 685C822 745 863 792 931 812C1013 838 1110 853 1167 906C1216 950 1238 1038 1254 1115V1254H0Z',
  'male-knit-outfit':'M0 0H1254V1254H0Z M412 684H814V737H803L797 730C769 759 723 790 658 798C579 799 527 791 487 771Q458 755 447 731L429 743H412Z',
  'male-outfit':'M0 1117C4 1047 31 984 69 949C119 921 179 905 245 880C333 850 418 817 471 803Q474 779 483 761C524 798 576 823 625 831C676 823 727 798 768 763Q776 774 782 804C843 835 930 866 1004 896C1096 935 1153 946 1192 974C1229 1013 1251 1066 1254 1117V1254H0Z',
  'male-studio-knit-outfit':'M0 650H200V926C278 897 355 863 429 830C461 813 492 799 507 808C548 834 578 843 628 843C677 843 710 831 743 807C750 802 757 801 766 805C804 821 830 838 865 854C940 886 1021 906 1100 940V650H1254V1254H0Z',
  'female-studio-knit-outfit':'M0 650H200V890C298 852 399 851 453 821C477 809 496 792 510 780Q516 777 524 785C554 809 588 820 629 820C668 820 702 806 727 784Q738 775 747 787C766 810 786 824 818 831C869 848 965 860 1025 880Q1073 902 1100 922V650H1254V1254H0Z',
};
const rearWraps = new Set(['male-rear','shemagh-rear']);

function prepareRigArt(key,image) {
  const matte = portraitMattes[key];
  if (!matte && !rearWraps.has(key)) return image;
  const surface = newSurface(image.width,image.height);
  const ctx = surface.getContext('2d');
  if (matte) {
    ctx.scale(image.width/FRAME,image.height/FRAME);
    if (key.endsWith('-blazer-outfit')) {
      drawArt(ctx,image);
      ctx.globalCompositeOperation = 'destination-in';
      ctx.filter = 'blur(.65px)';
      path(ctx,matte,'#fff');
      return surface;
    }
    ctx.clip(new Path2D(matte),'evenodd');
    drawArt(ctx,image);
    return surface;
  }
  // Continue the folds below the ears, under the jaw and into the shoulder overlap.
  const scale = image.height/FRAME;
  const fittedY = y => Math.round(y+168*scale*smoothUnit((y/scale-540)/370));
  const middle = image.width/2;
  for (let y = 0; y < image.height; y += 4) {
    const top = fittedY(y);
    if (top >= image.height) break;
    const next = Math.min(y+4,image.height);
    const height = fittedY(next)-top;
    const underlap = Math.round(99*scale*smoothUnit((y/scale-535)/145));
    ctx.drawImage(image,0,y,middle,next-y,0,top,middle+underlap,height);
    ctx.drawImage(image,middle,y,middle,next-y,middle-underlap,top,middle+underlap,height);
  }
  // Reinforce the translucent crossfade in the source drape so the scene cannot tint the cloth.
  const blendTop = fittedY(Math.round(605*scale));
  const blendHeight = fittedY(Math.round(720*scale))-blendTop;
  ctx.drawImage(surface,0,blendTop,surface.width,blendHeight,0,blendTop,surface.width,blendHeight);
  return surface;
}

function prepareWavesNape() {
  const front = sources.get('waves-head');
  const rear = sources.get('waves-rear');
  if (!front || !rear) return null;
  const texture = newSurface(FRAME);
  const strands = texture.getContext('2d');
  drawArt(strands,rear);
  drawArt(strands,front);

  const nape = newSurface(FRAME);
  const ctx = nape.getContext('2d');
  // Extend the inner locks behind the neck, using the texture from each side of the hairstyle.
  ctx.clip(new Path2D(
    'M365 475C405 481 437 493 465 512C491 534 519 575 533 619C554 681 567 739 578 793L597 928H344C361 827 381 756 380 682C378 611 367 530 365 475Z ' +
    'M890 474C857 484 819 496 795 522C762 558 748 609 725 665C703 733 687 852 667 928H910C892 815 869 745 872 667C876 589 888 532 890 474Z'
  ));
  for (let y = 474; y < 928; y += 3) {
    const sourceY = Math.min(y,769);
    const left = 390+57*smoothUnit((sourceY-505)/149);
    const right = 869-47*smoothUnit((sourceY-524)/115);
    ctx.drawImage(texture,327,sourceY,left-327,3,344,y,253,3);
    ctx.drawImage(texture,right,sourceY,925-right,3,667,y,243,3);
  }
  ctx.globalCompositeOperation = 'source-atop';
  ctx.fillStyle = '#100d162b';
  ctx.fillRect(0,0,FRAME,FRAME);
  return nape;
}

function prepareSideSupport(front,top,bottom,width) {
  const surface = newSurface(704);
  const ctx = surface.getContext('2d');
  ctx.scale(surface.width/FRAME,surface.height/FRAME);
  const scale = front.height/FRAME;
  const middle = front.width/2;
  // Back the aperture with the hair or cloth itself, underneath the selected face.
  for (let y=top;y<bottom;y+=4) {
    const inward = width*smoothUnit((y-top)/108)*smoothUnit((bottom-y)/110);
    ctx.globalAlpha = smoothUnit((y-top)/47)*smoothUnit((bottom-y)/35);
    ctx.drawImage(front,0,y*scale,middle,4*scale,0,y,FRAME/2+inward,4);
    ctx.drawImage(front,middle,y*scale,middle,4*scale,FRAME/2-inward,y,FRAME/2+inward,4);
  }
  return surface;
}

const facePlates = new Map();

function blendMaleHairline(ctx,key,tone) {
  const artwork = coloredLayer(key,tone,'skin');
  const ratio = MESH/FRAME;
  const underlay = newSurface(MESH);
  const under = underlay.getContext('2d',{willReadFrequently:true});
  under.drawImage(artwork,0,0,MESH,MESH);
  under.globalCompositeOperation = 'destination-in';
  under.fillStyle = linear(under,0,350*ratio,0,472*ratio,[[0,'#fff'],[1,'#fff0']]);
  under.fillRect(0,0,MESH,MESH);
  // Match the exposed forehead to the current skin before the front hair covers its edge.
  ctx.globalCompositeOperation = 'destination-over';
  drawArt(ctx,underlay);
  // Extend skin behind both fringe silhouettes using a clean strip of forehead.
  ctx.save();
  ctx.clip(new Path2D('M421 376Q428 308 472 271C543 213 689 195 762 241Q820 284 833 376Z'));
  ctx.drawImage(underlay,477*ratio,321*ratio,304*ratio,24*ratio,418,214,418,168);
  ctx.restore();
  const patch = under.getImageData(0,0,MESH,MESH);
  const face = ctx.getImageData(0,0,MESH,MESH);
  const corrections = [531,726].map(x => {
    const target = sampleSkin(face.data,MESH,x*ratio,327*ratio);
    const donor = sampleSkin(patch.data,MESH,x*ratio,327*ratio);
    return donor.map((value,c) => target[c]-value);
  });
  const swept = key === 'male-open-face';
  const cleanRow = Math.round(329*ratio)*MESH;
  for (let y=Math.floor(215*ratio);y<442*ratio;y++) {
    const rawY = y/ratio;
    for (let x=Math.floor(398*ratio);x<864*ratio;x++) {
      const i=(y*MESH+x)*4;
      const rawX = x/ratio;
      const temple = smoothUnit((Math.abs(rawX-629)-140)/44);
      const sideFade = smoothUnit((rawX-398)/44)*smoothUnit((864-rawX)/44);
      const opacity = patch.data[i+3]/255*sideFade*smoothUnit((352+temple*90-rawY)/65);
      const side = smoothUnit((rawX-516)/222);
      // The swept haircut donor contains an old forelock below the new hair edge.
      const fringeBottom = 354-(rawX-451)*.38;
      const fringe = swept ? smoothUnit((rawX-424)/28)*smoothUnit((651-rawX)/54)*smoothUnit((fringeBottom-rawY)/35) : 0;
      const clean = (cleanRow+Math.round((629+(rawX-629)*.73)*ratio))*4;
      for (let c=0;c<3;c++) {
        const correction = corrections[0][c]*(1-side)+corrections[1][c]*side;
        const color = clamp(patch.data[i+c]+correction);
        face.data[i+c] += (color-face.data[i+c])*opacity;
        face.data[i+c] += (clamp(patch.data[clean+c]+correction)-face.data[i+c])*fringe;
      }
    }
  }
  ctx.putImageData(face,0,0);
}

function clearFadeSideburns(data,beard) {
  const ratio = MESH/FRAME;
  const end = beard ? 552 : 606;
  // Open-face portraits retain the donor's sideburns. Feather in nearby skin above the beard line.
  for (const [root,cheek,direction] of [[410,462,1],[841,788,-1]]) {
    for (let y=Math.ceil(395*ratio);y<end*ratio;y++) {
      const sourceY = Math.max(y,Math.round(420*ratio));
      const slope = 24*smoothUnit((y/ratio-403)/163);
      const strength = smoothUnit((y/ratio-395)/41)*smoothUnit((end-y/ratio)/39);
      for (let step=-12;step<=44;step+=1/ratio) {
        const x = Math.round((root+(slope+step)*direction)*ratio);
        const amount = strength*smoothUnit((step+12)/15)*smoothUnit((44-step)/17);
        const sampleX = Math.round((cheek+step*.18*direction)*ratio);
        const pixel = (y*MESH+x)*4;
        const sample = (sourceY*MESH+sampleX)*4;
        const shade = .77+.23*smoothUnit((step+7)/37);
        for (let c=0;c<3;c++) data[pixel+c] += (data[sample+c]*shade-data[pixel+c])*amount;
      }
    }
  }
}

const femaleProfiles = {
  'classic-f':{
    jaw:'M0 0H1254V539H814C810 573 800 610 783 632C756 673 703 711 658 725C628 735 601 729 576 715C540 696 512 677 488 651C462 619 449 575 445 539H0Z',
    neck:1,chin:726,
  },
  'f-levant':{
    jaw:'M0 0H1254V534H814C808 574 802 612 779 639C756 666 700 704 657 721C629 731 604 722 581 708C545 685 516 662 495 639C470 611 458 570 452 534H0Z',
    neck:.95,chin:723,
  },
  'f-maghreb':{
    jaw:'M0 0H1254V536H818C810 578 799 615 775 643C744 682 708 712 659 727C627 735 601 728 570 714C535 696 509 674 483 642C457 610 447 574 443 536H0Z',
    neck:1.02,chin:728,
  },
  'f-broad':{
    jaw:'M0 0H1254V536H817C811 571 808 602 794 632C775 663 717 698 663 717C631 729 596 719 568 704C532 686 493 665 474 635C455 605 450 566 447 536H0Z',
    neck:1.03,chin:721,
  },
  'f-heart':{
    jaw:'M0 0H1254V530H809C803 573 792 611 772 633C740 668 691 698 655 713C633 725 610 714 592 703C555 681 520 656 498 629C476 602 465 567 460 530H0Z',
    neck:.91,chin:717,
  },
};
const neckArea = [435,630,390,240];
let femaleNeckTexture;

function femaleNeckPlate(facePixels,profile) {
  const sprite = sources.get('female-neck-fit') || sources.get('female-neck');
  if (!sprite) return null;
  const ratio = MESH/FRAME;
  const [x0,y0,width,height] = neckArea.map(value => Math.round(value*ratio));
  const surface = newSurface(width,height);
  const ctx = surface.getContext('2d',{willReadFrequently:true});
  if (!femaleNeckTexture) {
    ctx.drawImage(sprite,-x0,-y0,MESH,MESH);
    femaleNeckTexture = ctx.getImageData(0,0,width,height).data;
  }
  const donor = femaleNeckTexture;
  const offsets = [[568,671],[690,671]].map(([x,y]) => {
    const face = sampleSkin(facePixels,MESH,x*ratio,y*ratio);
    const skin = sampleSkin(donor,width,x*ratio-x0,746*ratio-y0);
    return skin.map((value,c) => face[c]-value);
  });
  const pixels = ctx.createImageData(width,height);
  for (let y=0;y<height;y++) {
    const rawY = (y+y0)/ratio;
    const sourceY = Math.min(height-1,Math.round((708+(rawY-630)*.63)*ratio-y0));
    const neckWidth = profile.neck+(1-profile.neck)*smoothUnit((rawY-711)/100);
    for (let x=0;x<width;x++) {
      const i = (y*width+x)*4;
      const rawX = (x+x0)/ratio;
      const neckX = Math.round((629+(rawX-629)/neckWidth)*ratio)-x0;
      if (neckX<0 || neckX>=width) continue;
      const alpha = donor[(y*width+neckX)*4+3]*smoothUnit((rawY-631)/19);
      if (alpha < 1) continue;
      const sourceX = Math.round((629+(rawX-629)*.55)*ratio-x0);
      const j = (sourceY*width+sourceX)*4;
      const side = smoothUnit((rawX-560)/138);
      const jaw = profile.chin-.0036*(rawX-629)**2;
      const shadow = .12*Math.exp(-((rawY-jaw)**2)/840);
      for (let c=0;c<3;c++) {
        const color = donor[j+c]+offsets[0][c]*(1-side)+offsets[1][c]*side;
        pixels.data[i+c] = clamp(color*(1-shadow));
      }
      pixels.data[i+3] = alpha;
    }
  }
  ctx.putImageData(pixels,0,0);
  return surface;
}

let maleNeckTexture;
function joinMaleNeck(ctx,facePixels) {
  const sprite = sources.get('male-neck-fit');
  if (!sprite) return;
  const top = 609, join = 758, cut = 820;
  const probes = [[521,759,521,769],[736,759,737,769]];
  const ratio = MESH/FRAME;
  const x0 = Math.round(446*ratio);
  const y0 = Math.round(top*ratio);
  const width = Math.round(365*ratio);
  const height = Math.round(876*ratio)-y0;
  if (!maleNeckTexture) {
    const p = newSurface(width,height).getContext('2d',{willReadFrequently:true});
    p.drawImage(sprite,-x0,-y0,MESH,MESH);
    maleNeckTexture = p.getImageData(0,0,width,height).data;
  }
  const neckPixels = maleNeckTexture;
  const raster = ctx.getImageData(x0,y0,width,height);
  const deltas = probes.map(([fx,fy,nx,ny]) => {
    const face = sampleSkin(facePixels,MESH,fx*ratio,fy*ratio);
    const neck = sampleSkin(neckPixels,width,nx*ratio-x0,ny*ratio-y0);
    return face.map((value,channel) => Math.max(-74,Math.min(55,value-neck[channel])));
  });
  for (let y=0;y<height;y++) {
    const rawY = (y+y0)/ratio;
    const available = smoothUnit((rawY-top)/27);
    for (let x=0;x<width;x++) {
      const rawX = (x+x0)/ratio;
      const i = (y*width+x)*4;
      const throat = smoothUnit(1-Math.abs(rawX-629)/149);
      const from = join-9+throat*15;
      const fade = smoothUnit((rawY-from)/(cut-from));
      const faceAlpha = raster.data[i+3]/255*(1-fade);
      const neckAlpha = neckPixels[i+3]/255*available*(1-faceAlpha);
      const total = faceAlpha+neckAlpha;
      if (total < .001) {
        raster.data.fill(0,i,i+4);
        continue;
      }
      const side = smoothUnit((rawX-522)/214);
      for (let c=0;c<3;c++) {
        const neck = clamp(neckPixels[i+c]+deltas[0][c]*(1-side)+deltas[1][c]*side);
        raster.data[i+c] = (raster.data[i+c]*faceAlpha+neck*neckAlpha)/total;
      }
      raster.data[i+3] = total*255;
    }
    fitMaleNeckRow(raster.data,y,width,x0,rawY,ratio);
  }
  ctx.putImageData(raster,x0,y0);
}

// Register the two sides of the neck to a single silhouette. The middle of the jaw stays anchored.
function fitMaleNeckRow(data,row,width,x0,rawY,ratio) {
  const start = 611;
  if (rawY <= start) return;
  const first = row*width*4;
  const source = data.slice(first,first+width*4);
  let left = 0, right = width-1;
  while (left < right && source[left*4+3]<205) left++;
  while (right > left && source[right*4+3]<205) right--;
  if (right-left < 12) return;
  const center = 629*ratio-x0;
  const bend = 715;
  const flare = smoothUnit((rawY-bend)/90);
  const radius = (144+41*flare)*ratio;
  const weight = smoothUnit((rawY-start)/(bend-start));
  const edgeL = left+(center-radius-left)*weight;
  const edgeR = right+(center+radius-right)*weight;
  const fixed = 75*ratio;
  for (let x=0;x<width;x++) {
    if (Math.abs(x-center)<=fixed) continue;
    const outsideL = x<center;
    const anchor = center+(outsideL ? -fixed : fixed);
    const edge = outsideL ? edgeL : edgeR;
    const distance = outsideL ? x-edge : edge-x;
    const i = first+x*4;
    const coverage = Math.min(1,Math.max(0,distance+.5));
    if (!coverage) { data[i+3]=0; continue; }
    const fraction = Math.min(1,(x-anchor)/(edge-anchor));
    const inset = 1+weight*2;
    const srcEdge = outsideL ? left+inset : right-inset;
    const u = anchor+(srcEdge-anchor)*fraction;
    const j = Math.floor(u)*4;
    const t = u-Math.floor(u);
    for (let c=0;c<3;c++) data[i+c] = source[j+c]*(1-t)+source[j+4+c]*t;
    data[i+3] = 255*coverage;
  }
}

function sampleSkin(data,stride,cx,cy) {
  const total = [0,0,0];
  let count = 0;
  for (let y=Math.round(cy)-2;y<=Math.round(cy)+2;y++) {
    for (let x=Math.round(cx)-2;x<=Math.round(cx)+2;x++) {
      const i = (stride*y+x)*4;
      if (data[i+3]<210) continue;
      for (let c=0;c<3;c++) total[c] += data[i+c];
      count++;
    }
  }
  return total.map((value,c) => count ? value/count : [171,116,80][c]);
}

const faceGeometry = {
  'classic-f': {left:[535,420,22,13,16],right:[719,419,22,14,17], lip:[629,611,72,17,24]},
  'f-levant':  {left:[538,420,20,11,13],right:[722,420,20,11,14], lip:[627,612,67,15,20]},
  'f-maghreb': {left:[537,421,22,13,16],right:[721,421,22,13,16], lip:[629,612,75,23,25]},
  'f-broad':   {left:[538,421,20,11,14],right:[719,421,20,11,13], lip:[627,612,72,15,19]},
  'f-heart':   {left:[542,420,20,13,14],right:[721,421,20,13,15], lip:[629,610,72,21,23]},
  'classic-m': {left:[536,422,18,12,13],right:[716,421,18,12,13], lip:[629,610,65,15,22]},
  'm-clean-oval':{left:[537,422,18,10,12],right:[716,422,18,10,12], lip:[629,610,63,12,18]},
  'm-clean-square':{left:[537,421,18,10,12],right:[717,421,18,10,12], lip:[629,612,70,16,23]},
  'm-gulf':    {left:[536,419,17,9,12],right:[715,419,17,10,12], lip:[629,613,61,12,17]},
  'm-maghreb': {left:[535,420,17,7,9],right:[718,420,17,7,9], lip:[629,612,73,15,23]},
  'm-goatee':  {left:[534,423,18,10,13],right:[720,423,18,10,13], lip:[629,612,66,13,17]},
  'm-moustache':{left:[536,421,18,10,12],right:[717,421,18,10,12], lip:[629,611,64,12,17]},
};

function recolorIris(data,geometry,color,ratio) {
  const [cx,cy,radius,top,bottom] = geometry;
  const tint = tintRgb(color);
  const tintLight = .25*tint[0]+.55*tint[1]+.20*tint[2];
  for (let y=Math.ceil((cy-top)*ratio);y<(cy+bottom)*ratio;y++) {
    const dy = y/ratio-cy;
    for (let x=Math.ceil((cx-radius)*ratio);x<(cx+radius)*ratio;x++) {
      const dx = x/ratio-cx;
      const circular = Math.hypot(dx,dy);
      const edge = smoothUnit((radius-circular)/4)*
        smoothUnit((dy+top)/3)*smoothUnit((bottom-dy)/3);
      if (edge === 0) continue;
      const index = (y*MESH+x)*4;
      const r=data[index],g=data[index+1],b=data[index+2];
      const light=.25*r+.55*g+.20*b;
      const pupil = smoothUnit((circular-5)/6)*smoothUnit((light-14)/24);
      // Mask the native pupil, highlights, eyelid and sclera before tinting the photographed iris.
      const highlights = 1-smoothUnit((light-117)/51);
      const amount = edge*pupil*highlights*.77;
      const brightness = light*(.96+.12*(tintLight/127))+17;
      for (let channel=0;channel<3;channel++) {
        const before = data[index+channel];
        const target = brightness + (tint[channel]-tintLight)*.74;
        data[index+channel] = before+(target-before)*amount;
      }
    }
  }
}

function recolorLips(data,geometry,style,model,ratio) {
  const [cx,cy,width,top,bottom] = geometry;
  const tint = tintRgb(style.finish);
  const tintLight = .29*tint[0]+.57*tint[1]+.14*tint[2];
  for (let y=Math.ceil((cy-top)*ratio);y<(cy+bottom)*ratio;y++) {
    const dy = y/ratio-cy;
    for (let x=Math.ceil((cx-width)*ratio);x<(cx+width)*ratio;x++) {
      const dx = x/ratio-cx;
      const arch = dy<0 ? top : bottom;
      const extent = Math.max(0,1-(dx/width)**2)*arch;
      const edge = smoothUnit((extent-Math.abs(dy))/6);
      if (edge === 0) continue;
      const index = (y*MESH+x)*4;
      const r=data[index],g=data[index+1],b=data[index+2];
      const light=.29*r+.57*g+.14*b;
      const skinGate = smoothUnit((b-g+32)/19);
      const lipGate = skinGate*smoothUnit((r-b-23)/22)*smoothUnit((light-31)/30);
      const amount = edge*lipGate*(model === 'male' ? .39 : .56);
      const brightness = light*(style.satin ? 1.026 : 1);
      for (let channel=0;channel<3;channel++) {
        const before = data[index+channel];
        const target = brightness + (tint[channel]-tintLight)*.77;
        data[index+channel] = before+(target-before)*amount;
      }
    }
  }
}

function prepareFacePlate(model,look) {
  const open = model === 'female'
    ? ['waves','short-wave'].includes(look.head)
    : ['crop','curly-fade','hamdaniya'].includes(look.head);
  const suffix = open ? '-open-face' : '-face';
  const alternate = look.identity + suffix;
  const hasAlternate = sources.has(alternate);
  const faceName = hasAlternate ? alternate : model + suffix;
  const underlayName = look.head === 'crop' ? 'male-open-face' : look.head + '-underlay';
  const hasUnderlay = model === 'male' && sources.has(underlayName);
  const exposedNeck = model === 'female' && !scarfCoversNeck(look.head);
  const eyeStyle = getPart('eyes',look.eyes);
  const mouthStyle = getPart('mouth',look.mouth);
  const eyeTexture = eyeStyle.iris || eyeStyle.shadow || eyeStyle.liner ? eyeStyle.id : '';
  const lipTexture = mouthStyle.finish ? mouthStyle.id : '';
  const key = [faceName,hasUnderlay ? underlayName : '',look.skin,look.detail,eyeTexture,lipTexture,exposedNeck].join(':');
  if (facePlates.has(key)) return facePlates.get(key);

  const nativeTone = getPart('skin',hasAlternate ? getPart('identity',look.identity).skin : 'honey').tone;
  const skinTone = getPart('skin',look.skin).tone;
  const tone = skinTone.map((value,index) => value - nativeTone[index]);
  const texture = coloredLayer(faceName,tone,'skin');
  if (!texture) return null;

  const surface = newSurface(MESH);
  const ctx = surface.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(texture,0,0,MESH,MESH);
  ctx.save();
  ctx.scale(MESH/FRAME,MESH/FRAME);
  if (hasUnderlay) blendMaleHairline(ctx,underlayName,skinTone);
  if (model === 'female') {
    ctx.globalCompositeOperation = 'destination-in';
    ctx.filter = 'blur(.65px)';
    path(ctx,femaleProfiles[look.identity].jaw,'#fff');
  }
  ctx.restore();
  const base = ctx.getImageData(0,0,MESH,MESH);
  if (look.head === 'curly-fade') clearFadeSideburns(base.data,getPart('identity',look.identity).beard);
  const geometry = faceGeometry[look.identity];
  const ratio = MESH/FRAME;
  if (eyeStyle.iris) {
    recolorIris(base.data,geometry.left,eyeStyle.iris,ratio);
    recolorIris(base.data,geometry.right,eyeStyle.iris,ratio);
  }
  if (mouthStyle.finish) recolorLips(base.data,geometry.lip,mouthStyle,model,ratio);
  if (model === 'male' && look.detail === 'stubble') applyStubble(base.data,geometry.lip,ratio);
  ctx.putImageData(base,0,0);

  ctx.save();
  ctx.scale(ratio,ratio);
  ctx.globalCompositeOperation = 'source-atop';
  drawEyeTexture(ctx,geometry,eyeStyle);
  drawFaceDetail(ctx,model,look.detail,look.skin,geometry);
  ctx.restore();
  if (model === 'male') joinMaleNeck(ctx,base.data);
  const neck = exposedNeck ? femaleNeckPlate(base.data,femaleProfiles[look.identity]) : null;
  const pixels = ctx.getImageData(0,0,MESH,MESH).data;
  const distance = new Uint8Array(MESH * MESH);
  for (let i=0;i<distance.length;i++) distance[i] = pixels[i*4+3] >= 246 ? 32 : 0;
  // Distance to the nearest cutout edge. Pin a strip along the face, ears, and collar.
  for (let y=1;y<MESH-1;y++) {
    for (let x=1;x<MESH-1;x++) {
      const i = y*MESH+x;
      distance[i] = Math.min(distance[i],distance[i-1]+1,distance[i-MESH]+1);
    }
  }
  for (let y=MESH-2;y>0;y--) {
    for (let x=MESH-2;x>0;x--) {
      const i = y*MESH+x;
      distance[i] = Math.min(distance[i],distance[i+1]+1,distance[i+MESH]+1);
    }
  }
  const plate = {key,surface,pixels,distance,geometry,neck};
  if (facePlates.size >= 14) facePlates.delete(facePlates.keys().next().value);
  facePlates.set(key,plate);
  return plate;
}

// Compact zones in the original portrait coordinate system. The cheeks, jaw and
// chin fall back to zero outside their own areas, leaving the central features fixed.
const contourZones = {
  female:{cheek:[135,518,70,73],jaw:[113,627,68,78],chin:[0,686,89,51]},
  male:{cheek:[139,522,67,76],jaw:[122,658,63,81],chin:[0,727,87,54]},
};
const contourStrength = value => {
  const amount = (value || 0) / 100;
  return amount * (.65 + .35 * Math.abs(amount));
};
function zoneWeight(x,y,[cx,cy,rx,ry]) {
  const distance = ((x-cx)/rx) ** 2 + ((y-cy)/ry) ** 2;
  return distance >= 1 ? 0 : (1-distance) ** 3;
}

function reshapeFemaleContour(pixels,look) {
  const source = pixels.slice();
  const ratio = MESH/FRAME;
  const cheek = 13*contourStrength(look.cheek);
  const jaw = 17*contourStrength(look.shape);
  const chin = 10*contourStrength(look.chin);
  const limits = Math.ceil(14*ratio);
  const stride = MESH*4;
  // Sample colour and coverage together so the old contour cannot remain as an opaque rim.
  for (let y=Math.floor(470*ratio);y<Math.ceil(763*ratio);y++) {
    const rawY = y/ratio;
    const cheekBand = smoothUnit((rawY-473)/85)*smoothUnit((676-rawY)/106);
    const jawBand = smoothUnit((rawY-517)/102)*smoothUnit((747-rawY)/101);
    const chinBand = smoothUnit((rawY-638)/77)*smoothUnit((763-rawY)/29);
    for (let x=Math.floor(408*ratio)-limits;x<Math.ceil(850*ratio)+limits;x++) {
      const offset = x/ratio-630;
      const side = Math.abs(offset);
      const outer = smoothUnit((side-76)/73);
      const dx = -Math.sign(offset)*(cheek*cheekBand+jaw*jawBand)*outer*ratio;
      const dy = -chin*chinBand*smoothUnit((119-side)/104)*ratio;
      if (Math.abs(dx)+Math.abs(dy)<.02) continue;
      const sx = x+dx, sy = y+dy;
      const ix = Math.floor(sx), iy = Math.floor(sy);
      const fx = sx-ix, fy = sy-iy;
      const i = (iy*MESH+ix)*4, dest = (y*MESH+x)*4;
      const w0 = (1-fx)*(1-fy)*source[i+3], w1 = fx*(1-fy)*source[i+7];
      const w2 = (1-fx)*fy*source[i+stride+3], w3 = fx*fy*source[i+stride+7];
      const alpha = w0+w1+w2+w3;
      pixels[dest+3] = alpha;
      for (let c=0;c<3;c++) {
        pixels[dest+c] = alpha > 0 ? (source[i+c]*w0+source[i+4+c]*w1+
          source[i+stride+c]*w2+source[i+stride+4+c]*w3)/alpha : 0;
      }
    }
  }
}

function deformFace(model,look,blink) {
  const plate = prepareFacePlate(model,look);
  if (!plate) return null;
  const {shape,cheek,chin,eyebrow,nose,eyes,mouth} = look;
  if (!shape && !cheek && !chin && !eyebrow && !nose && eyes === 'soft' && mouth === 'soft' && !blink) {
    return plate.surface;
  }
  const key = [plate.key,shape,cheek,chin,eyebrow,nose,eyes,mouth,blink].join(':');
  if (meshCache.has(key)) return meshCache.get(key);

  const output = newSurface(MESH);
  const ctx = output.getContext('2d');
  const result = ctx.createImageData(MESH,MESH);
  const input = plate.pixels;
  result.data.set(input);
  const ratio = MESH / FRAME;
  const anchors = pointMap[model];
  const zones = contourZones[model];
  const eyeStyle = getPart('eyes',eyes);
  const mouthStyle = getPart('mouth',mouth);
  const eyeScale = Math.max(.76,Math.min(1.14,eyeStyle.scale - blink * .035));
  const meshOutline = model === 'female';
  const cheekStrength = meshOutline ? 0 : contourStrength(cheek)*10;
  const jawStrength = meshOutline ? 0 : contourStrength(shape)*12;
  const chinStrength = meshOutline ? 0 : contourStrength(chin)*8;
  const noseWidth = nose / 100 * .22;
  const xMid = anchors.center * ratio;
  const [mouthX,mouthY,mouthWidth,lipTop,lipBottom] = plate.geometry.lip;
  const mx = mouthX*ratio;
  const my = mouthY*ratio;
  const eyesAt = [plate.geometry.left,plate.geometry.right];

  for (let y=105;y<308;y++) {
    const rawY = y / ratio;
    for (let x=128;x<356;x++) {
      const pixel = y*MESH+x;
      const dest = pixel*4;
      const edge = smoothUnit((plate.distance[pixel]-3)/12);
      if (edge === 0) continue;

      const relativeX = (x-xMid)/ratio;
      const side = Math.abs(relativeX);
      const featureClearance = smoothUnit((side-90)/31)*smoothUnit((rawY-463)/24);
      const lowerFaceX = featureClearance*(cheekStrength*zoneWeight(side,rawY,zones.cheek)
        + jawStrength*zoneWeight(side,rawY,zones.jaw));
      let offsetX = -Math.sign(relativeX)*lowerFaceX*ratio;
      const mouthClearance = smoothUnit((rawY - mouthY - 39)/18);
      let offsetY = -chinStrength*zoneWeight(relativeX,rawY,zones.chin)*mouthClearance*ratio;
      const noseArea = ((x-xMid)/27) ** 2 + ((y - 532*ratio)/22) ** 2;
      offsetX += (xMid-x)*noseWidth*falloff(noseArea);

      for (let eye=0;eye<eyesAt.length;eye++) {
        const [rawX,rawEyeY] = eyesAt[eye];
        const dx = x-rawX*ratio;
        const dy = y-rawEyeY*ratio;
        const eyeArea = (dx/30) ** 2 + (dy/12) ** 2;
        const tilt = eyeStyle.tilt*.8*(eye === 0 ? 1 : -1);
        offsetY += (dy*(1/eyeScale-1)+dx*tilt)*falloff(eyeArea);

        const [browX,browY] = anchors.brows[eye];
        const browArea = ((x-browX*ratio)/36) ** 2 + ((y-browY*ratio)/12) ** 2;
        const lift = eyeStyle.arch*(eyes === 'curious' && eye === 1 ? .12 : .5)+eyebrow*.046;
        offsetY += lift*falloff(browArea)*smoothUnit((rawEyeY-22-rawY)/12);
      }
      const dx = x-mx;
      const dy = y-my;
      const lipHeight = (dy < 0 ? lipTop + 8 : lipBottom + 10)*ratio;
      const lip = falloff((dx/((mouthWidth+20)*ratio)) ** 2 + (dy/lipHeight) ** 2);
      const expression = model === 'male' ? .78 : 1;
      offsetX += dx*(1/mouthStyle.width-1)*lip*expression;
      offsetY += (dy*(1/mouthStyle.height-1)+Math.abs(dx)/30*mouthStyle.curve)*lip*expression;

      if (Math.abs(offsetX)+Math.abs(offsetY)<.02) continue;
      const sx = x+Math.max(-7,Math.min(7,offsetX))*edge;
      const sy = y+Math.max(-7,Math.min(7,offsetY))*edge;
      const px = Math.floor(sx), py = Math.floor(sy);
      const fx = sx-px, fy = sy-py;
      const i = (py*MESH+px)*4;
      if (Math.min(input[i+3],input[i+7],input[i+MESH*4+3],input[i+MESH*4+7]) < 238) continue;
      for (let c=0;c<3;c++) {
        const a = input[i+c]*(1-fx)+input[i+4+c]*fx;
        const b = input[i+MESH*4+c]*(1-fx)+input[i+MESH*4+4+c]*fx;
        result.data[dest+c] = a*(1-fy)+b*fy;
      }
    }
  }
  if (meshOutline && (cheek || shape || chin)) reshapeFemaleContour(result.data,look);
  ctx.putImageData(result,0,0);
  if (meshCache.size >= 24) meshCache.delete(meshCache.keys().next().value);
  meshCache.set(key,output);
  return output;
}

function drawEyeTexture(ctx,geometry,style) {
  for (const [x,y] of [geometry.left,geometry.right]) {
    if (style.shadow) {
      const shadow = ctx.createRadialGradient(x,y-28,1,x,y-28,61);
      shadow.addColorStop(0,style.shadow+'42');
      shadow.addColorStop(.68,style.shadow+'24');
      shadow.addColorStop(1,style.shadow+'00');
      ellipse(ctx,x,y-26,62,19,shadow);
    }
    if (style.liner) {
      const direction = x<627 ? -1 : 1;
      path(ctx,'M'+(x-direction*21)+' '+(y-17)+' Q'+(x+direction*27)+' '+(y-33)+' '+(x+direction*59)+' '+(y-6),null,'#28202a75',3.2);
    }
  }
}

function stubbleGrain(x,y) {
  let hash = Math.imul(x,374761393)+Math.imul(y,668265263);
  hash = Math.imul(hash^(hash>>>13),1274126177);
  return ((hash^(hash>>>16))>>>0)/4294967296;
}

function applyStubble(pixels,[mouthX,mouthY,lipWidth,lipTop,lipBottom],ratio) {
  for (let y=Math.ceil((mouthY-58)*ratio);y<(mouthY+148)*ratio;y++) {
    const dy = y/ratio-mouthY;
    const jawFade = smoothUnit((dy-29)/26)*smoothUnit((148-dy)/24);
    for (let x=Math.ceil((mouthX-177)*ratio);x<(mouthX+177)*ratio;x++) {
      const dx = x/ratio-mouthX, side = Math.abs(dx);
      const radiusY = (dy<0 ? lipTop : lipBottom)+9;
      const lip = (dx/(lipWidth+11))**2+(dy/radiusY)**2;
      const jaw = Math.exp(-(((dy-91+.0023*side**2)/34)**2))*
        smoothUnit((177-side)/65)*jawFade;
      const upperLip = zoneWeight(side,dy,[33,-30,49,27]);
      const growth = Math.max(jaw,upperLip*.56)*smoothUnit((lip-.94)/.61);
      if (growth<.005) continue;

      const p = (y*MESH+x)*4;
      const r = pixels[p], g = pixels[p+1], b = pixels[p+2], a = pixels[p+3];
      // Follow the skin's existing light and let dense, baked-in beard texture show through.
      const skin = smoothUnit((r-b-7)/27)*smoothUnit((a-180)/66);
      const root = smoothUnit((stubbleGrain(x,y)-.57)/.32);
      const tip = smoothUnit((stubbleGrain(x+Math.sign(dx),y-1)-.75)/.23)*.45;
      const darken = growth*skin*(.097+.24*Math.max(root,tip));
      pixels[p] = r*(1-darken);
      pixels[p+1] = g*(1-darken*.87);
      pixels[p+2] = b*(1-darken*.72);
    }
  }
}

function drawFaceDetail(ctx,model,detail,skin,geometry) {
  if (detail === 'natural') return;
  if (detail === 'freckles') {
    for (let i=0;i<43;i++) {
      const x=481+(i*41)%282;
      const y=478+(i*41)%89+Math.sin((x-620)/80)*13;
      ellipse(ctx,x,y,1+(i%5)*.36,.8+(i%3)*.4,i%3===0 ? '#682b2357' : '#63382d37');
    }
  }
  if (detail === 'moles') {
    ellipse(ctx,746,488,4.8,4.4,'#42251cc9');
    ellipse(ctx,523,581,3,2.5,'#522d28a0');
  }
  if (detail === 'flush') {
    for (const x of [495,767]) {
      const glow=ctx.createRadialGradient(x,534,0,x,534,57);
      glow.addColorStop(0,'#c948663b');
      glow.addColorStop(1,'#e4568000');
      ellipse(ctx,x,534,57,41,glow);
    }
  }
  if (detail === 'kohl') {
    for (const [x,y] of [geometry.left,geometry.right]) {
      const out = x<620 ? -1 : 1;
      path(ctx,'M'+(x+out*19)+' '+(y-28)+'Q'+(x+out*48)+' '+(y-22)+' '+(x+out*65)+' '+(y-32),null,'#211c24c8',4.3);
    }
  }
  if (detail === 'sunspots') {
    for (let i=0;i<32;i++) {
      const x=473+(i*83)%311;
      const y=505+(i*23)%59;
      ellipse(ctx,x,y,1.4+(i%4)*.7,1.15+(i%3)*.55,i%5===0 ? '#78362986' : '#723c2c63');
    }
  }
  if (detail === 'blush' || detail === 'warm-under-eye') {
    const blush = detail === 'blush';
    for (const x of blush ? [491,764] : [537,720]) {
      const y = blush ? 535 : 466;
      const glow = ctx.createRadialGradient(x,y,0,x,y,blush ? 64 : 55);
      glow.addColorStop(0,blush ? '#d37b5e5d' : '#714a414a');
      glow.addColorStop(1,'#a35e4a00');
      ellipse(ctx,x,y,blush ? 64 : 55,blush ? 43 : 18,glow);
    }
  }
  if (detail === 'liner') {
    for (const [x,y] of [geometry.left,geometry.right]) {
      const out = x<627 ? -1 : 1;
      path(ctx,'M'+(x+out*15)+' '+(y-27)+'Q'+(x+out*40)+' '+(y-25)+' '+(x+out*62)+' '+(y-3)+'l'+(out*13)+' -17',null,'#2b1d26d0',4.2);
    }
  }
  if (detail === 'brow-notch') {
    const [x,y] = pointMap[model].brows[1];
    const tone = getPart('skin',skin).color;
    path(ctx,'M'+(x+20)+' '+(y-9)+'l10 21',null,tone+'b6',4);
  }
}

function drawStudioBackdrop(ctx,look) {
  const [halo,dusk,ink] = getPart('backdrop',look.backdrop).colors;
  const artwork = sources.get('scene-' + look.backdrop);
  if (artwork) {
    ctx.drawImage(artwork,0,0,FRAME,FRAME);
    const vignette = ctx.createRadialGradient(627,556,195,627,605,824);
    vignette.addColorStop(0,'#0e172126');
    vignette.addColorStop(.64,'#0e172108');
    vignette.addColorStop(1,'#080e1d85');
    ctx.fillStyle = vignette;
    ctx.fillRect(0,0,FRAME,FRAME);
    return;
  }
  const light = ctx.createRadialGradient(623,465,40,623,560,812);
  light.addColorStop(0,halo);
  light.addColorStop(.64,dusk);
  light.addColorStop(1,ink);
  ctx.fillStyle = light;
  ctx.fillRect(0,0,FRAME,FRAME);
}

function drawRear(ctx,model,look,color) {
  const rearName = look.head === 'ghutra' ? model + '-rear' : look.head + '-rear';
  const reference = getPart('head',look.head).colors[0];
  if (model === 'female') drawArt(ctx,tintFabric(look.head+'-lining',color,reference));
  if (look.head === 'waves') drawArt(ctx,tintFabric('waves-nape',color,reference));
  const rear = tintFabric(rearName,color,reference,look.head === 'shemagh' ? 'shemagh' : 'fabric');
  drawArt(ctx,rear);
}

function supportClothing(ctx,model,look,color) {
  const layer = model + '-' + look.outfit + '-outfit';
  const native = model === 'female' ? 'abaya' : 'thobe';
  const fullCollar = model === 'female' && ['turban','waves','short-wave'].includes(look.head);
  const sprite = sources.has(layer) ? layer : fullCollar ? 'female-collar' : model+'-outfit';
  const reference = getPart('outfit',sources.has(layer) ? look.outfit : native).colors[0];
  const garment = tintFabric(sprite,color,reference);
  if (!garment) return;
  const lowCollar = look.outfit === 'studio-knit' || look.outfit === 'thobe';
  const lift = model === 'male' ? (lowCollar ? 53 : 22) : (lowCollar ? 48 : 13);
  // Move shoulders and neckline together. Bottom-crop the original fabric at the same portrait boundary.
  const collarY = lowCollar ? 825 : 765;
  const stretch = 1+lift/(FRAME-collarY);
  ctx.drawImage(garment,0,FRAME*(1-stretch),FRAME,FRAME*stretch);

}

function drawHead(ctx,model,look,color) {
  const head = look.head;
  const reference = getPart('head',head).colors[0];
  const relativeLayer = head === 'hijab' || head === 'ghutra' ? model + '-head'
    : head === 'shayla' && sources.has('shayla-complete') ? 'shayla-complete' : head + '-head';
  drawArt(ctx,tintFabric(relativeLayer,color,reference,head === 'shemagh' ? 'shemagh' : 'fabric'));
  if (head === 'shayla' && !sources.has('shayla-complete')) {
    drawArt(ctx,tintFabric('shayla-drape',color,reference));
  }
}

function fitImage(ctx,image,x,y,width,height) {
  const scale = Math.min(width/image.width,height/image.height);
  const outWidth = image.width*scale;
  const outHeight = image.height*scale;
  ctx.drawImage(image,x+(width-outWidth)*.5,y+(height-outHeight)*.5,outWidth,outHeight);
}

const pinAnchors = {
  hijab:[836,348],shayla:[845,355],turban:[815,316],niqab:[853,353],
  waves:[830,346],'short-wave':[832,348],ghutra:[866,322],shemagh:[875,324],
  hamdaniya:[847,321],crop:[824,302],'curly-fade':[816,288],
};
const tintedLenses = {
  sunglasses:{
    inset:'M44 54C50 29 75 21 128 21C174 21 202 29 214 51C224 77 208 124 193 148C179 172 154 175 112 175C73 175 52 170 45 142C38 119 37 77 44 54Z M298 51C310 28 338 21 385 21C438 21 461 30 468 54C475 80 472 116 465 141C457 169 440 175 400 175C358 175 333 172 319 148C303 123 288 77 298 51Z',
    transmission:[.27,.43,.51],
  },
  aviator:{
    inset:'M28 62C41 29 68 17 102 14C147 8 186 13 212 30C232 43 231 71 219 103C202 146 165 181 127 195C97 205 69 194 49 167C28 138 19 94 28 62Z M293 31C319 13 359 8 406 14C443 18 470 33 482 62C492 93 483 136 462 165C442 193 416 205 385 195C348 180 311 148 293 104C281 72 275 45 293 31Z',
    transmission:[.30,.48,.65],
  },
};
const translucentAccessories = new Map();

function accessoryArt(id) {
  const source = sources.get('object-' + id);
  const lenses = tintedLenses[id];
  if (!source || !lenses) return source;
  if (translucentAccessories.has(id)) return translucentAccessories.get(id);
  const surface = newSurface(source.width,source.height);
  const ctx = surface.getContext('2d');
  ctx.drawImage(source,0,0);
  ctx.globalCompositeOperation = 'destination-out';
  ctx.filter = 'blur(.8px)';
  const mask = ctx.createLinearGradient(0,0,0,source.height);
  lenses.transmission.forEach((alpha,index) => mask.addColorStop(index*.5,'rgba(0,0,0,'+alpha+')'));
  path(ctx,lenses.inset,mask);
  translucentAccessories.set(id,surface);
  return surface;
}

function drawWearable(ctx,model,look) {
  const item = getPart('wearable',look.wearable);
  const image = accessoryArt(item?.id);
  if (!image) return;
  if (item.anchor === 'eyes') {
    const {left,right} = faceGeometry[look.identity];
    const x = (left[0]+right[0])/2;
    const y = (left[1]+right[1])/2+4;
    const width = item.width*(right[0]-left[0])/182;
    const h = width*image.height/image.width;
    ctx.drawImage(image,x-width/2,y-h/2,width,h);
  } else {
    const [x,y] = pinAnchors[look.head];
    const pearl = item.id === 'pearl-pin';
    const h = item.width*image.height/image.width;
    ctx.drawImage(image,x+(pearl ? 14 : 0)-item.width/2,y-(pearl ? 14 : 0)-h/2,item.width,h);
  }
}

function drawProp(ctx,look) {
  const item = getPart('prop',look.prop);
  const image = sources.get('object-' + item?.id);
  if (image) fitImage(ctx,image,...item.box);
}

function drawScene(canvas,look) {
  const ctx = canvas.getContext('2d');
  const scale = Math.max(canvas.width,canvas.height)/FRAME;
  ctx.setTransform(scale,0,0,scale,(canvas.width-FRAME*scale)/2,(canvas.height-FRAME*scale)*.55);
  ctx.imageSmoothingQuality = 'high';
  drawStudioBackdrop(ctx,look);
}
const scarfCoversNeck = head => ['hijab','shayla','niqab'].includes(head);

function composeCharacter(ctx,model,look,blink = 0) {
  const headColor = getPart('head',look.head).colors[look.headColor];
  const outfitColor = getPart('outfit',look.outfit).colors[look.outfitColor];
  const coveredNeck = model === 'female' && scarfCoversNeck(look.head);
  drawRear(ctx,model,look,headColor);
  if (coveredNeck) supportClothing(ctx,model,look,outfitColor);
  if (model === 'female' && !coveredNeck) {
    const neck = prepareFacePlate(model,look)?.neck;
    if (neck) ctx.drawImage(neck,...neckArea);
  }
  drawArt(ctx,deformFace(model,look,blink));
  // Loose hair and men's wraps let the garment meet the exposed neck. Close wraps
  // form their own neckline, with the inner outfit behind the face and scarf.
  if (!coveredNeck) supportClothing(ctx,model,look,outfitColor);
  drawHead(ctx,model,look,headColor);
  drawWearable(ctx,model,look);
  drawProp(ctx,look);
}
function drawPortrait(canvas,model,look,blink = 0) {
  const ctx = canvas.getContext('2d');
  ctx.setTransform(canvas.width / FRAME,0,0,canvas.height / FRAME,0,0);
  ctx.clearRect(0,0,FRAME,FRAME);
  ctx.save();
  ctx.translate(FRAME * .091,FRAME * .182);
  ctx.scale(.818,.818);
  composeCharacter(ctx,model,look,blink);
  ctx.restore();
}
const crops = {
  identity:[230,90,795,760], skin:[430,345,394,302], eyes:[435,312,385,202],
  mouth:[505,541,251,150], detail:[425,350,409,397],head:[223,20,808,847],outfit:[35,709,1184,545],
};
const cardCache = new Map();
function drawAccessoryCard(ctx,canvas,look,slot) {
  const id = look[slot];
  const image = accessoryArt(id);
  if (image) {
    fitImage(ctx,image,15,8,canvas.width-30,canvas.height-16);
  } else if (id === 'none') {
    const x = canvas.width/2, y = canvas.height/2;
    ellipse(ctx,x,y,15,15,null,'#a2b8bbba',1.8);
    path(ctx,'M'+(x-10)+' '+(y+10)+'l20-20',null,'#a2b8bbba',1.8);
  }
}
function drawCard(canvas,model,look,slot) {
  const ctx = canvas.getContext('2d');
  ctx.setTransform(1,0,0,1,0,0);
  if (slot === 'backdrop') {
    const artwork = sources.get('scene-'+look.backdrop);
    if (!artwork) return drawScene(canvas,look);
    const scale = Math.max(canvas.width/artwork.width,canvas.height/artwork.height);
    const w = artwork.width*scale, h = artwork.height*scale;
    ctx.drawImage(artwork,(canvas.width-w)/2,(canvas.height-h)/2,w,h);
    return;
  }
  ctx.fillStyle = linear(ctx,0,0,canvas.width,canvas.height,[[0,'#283d43'],[1,'#152631']]);
  ctx.fillRect(0,0,canvas.width,canvas.height);
  if (accessorySlots.includes(slot)) return drawAccessoryCard(ctx,canvas,look,slot);
  const key = [model,slot,JSON.stringify(look)].join(':');
  let source = cardCache.get(key);
  if (!source) {
    source = newSurface(520);
    const composition = source.getContext('2d');
    composition.scale(source.width/FRAME,source.height/FRAME);
    if (['identity','head','model'].includes(slot)) composeCharacter(composition,model,look);
    else if (slot === 'outfit') {
      const color = getPart('outfit',look.outfit).colors[look.outfitColor];
      supportClothing(composition,model,look,color);
    } else {
      drawArt(composition,deformFace(model,look,0));
    }
    if (cardCache.size >= 48) cardCache.delete(cardCache.keys().next().value);
    cardCache.set(key,source);
  }
  const [x,y,w,h] = crops[slot] || [180,62,886,916];
  const ratio = source.width / FRAME;
  const scale = Math.min(canvas.width/w,canvas.height/h);
  ctx.drawImage(source,x*ratio,y*ratio,w*ratio,h*ratio,
    (canvas.width-w*scale)/2,(canvas.height-h*scale)/2,w*scale,h*scale);
}
