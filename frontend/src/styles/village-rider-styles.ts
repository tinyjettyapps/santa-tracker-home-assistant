/* Layer 3 riders (bikes, wheelchair, boards) crossing the square, ported from the site's modvil layer3 SCSS. */
import { css } from "lit";

export const villageRiderStyles = css`
  .elfbike1, .elfbike2, .elfbike3, .elfbike4, .elfbike5, .elfbike6, .elfchair, .elfboard1, .elfboard2 {
    position: absolute;
    animation-duration: 14s;
    animation-iteration-count: infinite;
    animation-timing-function: linear;
    animation-fill-mode: forwards;
  }
  .elfbike1 { width: 80px; height: 94px; left: calc(50% + -165px); top: 590px; background-image: var(--img-elfbike1); animation-name: elfbike1; }
  .elfbike2 { width: 77px; height: 78px; left: calc(50% + -85px); top: 580px; background-image: var(--img-elfbike2); animation-name: elfbike2; }
  .elfbike3 { width: 81px; height: 93px; left: calc(50% + 243px); top: 580px; background-image: var(--img-elfbike3); animation-name: elfbike3; }
  .elfbike4 { width: 104px; height: 113px; left: calc(50% + 15px); top: 540px; background-image: var(--img-elfbike4); animation-name: elfbike4; }
  .elfbike5 { width: 103px; height: 120px; left: calc(50% + 125px); top: 560px; background-image: var(--img-elfbike5); animation-name: elfbike5; }
  .elfbike6 { width: 104px; height: 119px; left: calc(50% + -265px); top: 550px; background-image: var(--img-elfbike6); animation-name: elfbike6; }
  .elfchair { width: 97px; height: 77px; left: calc(50% + 392px); top: 620px; background-image: var(--img-elfchair); animation-name: elfchair; }
  .elfboard1 { width: 72px; height: 108px; left: calc(50% + 449px); top: 636px; background-image: var(--img-elfboard1); animation-name: elfboard1; }
  .elfboard2 { width: 65px; height: 94px; left: calc(50% + 545px); top: 624px; background-image: var(--img-elfboard2); animation-name: elfboard2; }
  .elfchair::after {
    content: "";
    position: absolute;
    left: 20px;
    top: 40px;
    width: 30px;
    height: 30px;
    background-image: var(--img-elfchair-wheel);
    animation: wheel 500ms infinite linear;
  }
  @keyframes wheel {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes elfbike1 {
    0% { transform: translate3d(-945px, -145px, 0) rotateZ(20deg); }
    10% { transform: translate3d(-945px, -145px, 0) rotateZ(20deg); }
    25% { transform: translate3d(-425px, 25px, 0) rotateZ(-10deg); }
    50% { transform: translate3d(335px, -15px, 0) rotateZ(10deg); }
    65% { transform: translate3d(745px, 75px, 0) rotateZ(30deg); }
    90% { transform: translate3d(1005px, 465px, 0) rotateZ(50deg); }
    100% { transform: translate3d(1005px, 465px, 0) rotateZ(50deg); }
  }
  @keyframes elfbike2 {
    0% { transform: translate3d(-1015px, -45px, 0) rotateZ(15deg); }
    16% { transform: translate3d(-1015px, -45px, 0) rotateZ(15deg); }
    33% { transform: translate3d(-495px, 55px, 0) rotateZ(2deg); }
    49% { transform: translate3d(115px, -35px, 0) rotateZ(2deg); }
    62% { transform: translate3d(465px, -25px, 0) rotateZ(12deg); }
    85% { transform: translate3d(875px, 485px, 0) rotateZ(52deg); }
    100% { transform: translate3d(875px, 485px, 0) rotateZ(52deg); }
  }
  @keyframes elfbike3 {
    0% { transform: translate3d(-1355px, -56px, 0) rotateZ(5deg); }
    14% { transform: translate3d(-1355px, -56px, 0) rotateZ(5deg); }
    32% { transform: translate3d(-695px, 50px, 0) rotateZ(-5deg); }
    50% { transform: translate3d(-205px, -3px, 0) rotateZ(3deg); }
    65% { transform: translate3d(275px, 47px, 0) rotateZ(13deg); }
    90% { transform: translate3d(685px, 477px, 0) rotateZ(33deg); }
    100% { transform: translate3d(685px, 477px, 0) rotateZ(33deg); }
  }
  @keyframes elfbike4 {
    0% { transform: translate3d(-1135px, -75px, 0) rotateZ(15deg); }
    26% { transform: translate3d(-1135px, -75px, 0) rotateZ(15deg); }
    48% { transform: translate3d(-655px, 55px, 0) rotateZ(-5deg); }
    70% { transform: translate3d(-35px, -35px, 0) rotateZ(2deg); }
    84% { transform: translate3d(435px, 65px, 0) rotateZ(2deg); }
    99% { transform: translate3d(1015px, 515px, 0) rotateZ(42deg); }
    100% { transform: translate3d(1015px, 515px, 0) rotateZ(42deg); }
  }
  @keyframes elfbike5 {
    0% { transform: translate3d(-1255px, -65px, 0) rotateZ(2deg); }
    20% { transform: translate3d(-1255px, -65px, 0) rotateZ(2deg); }
    40% { transform: translate3d(-615px, 15px, 0) rotateZ(2deg); }
    60% { transform: translate3d(-45px, -15px, 0) rotateZ(0deg); }
    75% { transform: translate3d(445px, 15px, 0) rotateZ(18deg); }
    95% { transform: translate3d(715px, 505px, 0) rotateZ(29deg); }
    100% { transform: translate3d(715px, 505px, 0) rotateZ(29deg); }
  }
  @keyframes elfbike6 {
    0% { transform: translate3d(-865px, -115px, 0) rotateZ(19deg); }
    20% { transform: translate3d(-865px, -115px, 0) rotateZ(19deg); }
    45% { transform: translate3d(-245px, 65px, 0) rotateZ(-1deg); }
    65% { transform: translate3d(325px, -45px, 0) rotateZ(3deg); }
    80% { transform: translate3d(785px, 65px, 0) rotateZ(16deg); }
    97% { transform: translate3d(1215px, 515px, 0) rotateZ(36deg); }
    100% { transform: translate3d(1215px, 515px, 0) rotateZ(36deg); }
  }
  @keyframes elfchair {
    0% { transform: translate3d(-1555px, -165px, 0) rotateZ(0deg); }
    1% { transform: translate3d(-1555px, -165px, 0) rotateZ(0deg); }
    15% { transform: translate3d(-965px, 35px, 0) rotate(-6deg); }
    40% { transform: translate3d(-25px, -45px, 0) rotate(-6deg); }
    47% { transform: translate3d(204px, 35px, 0) rotate(8deg); }
    65% { transform: translate3d(534px, 435px, 0) rotate(15deg); }
    100% { transform: translate3d(534px, 435px, 0) rotate(15deg); }
  }
  @keyframes elfboard1 {
    0% { transform: translate3d(-1555px, -175px, 0) rotateZ(5deg); }
    6% { transform: translate3d(-1555px, -175px, 0) rotateZ(5deg); }
    25% { transform: translate3d(-935px, -15px, 0) rotateZ(-15deg); }
    47.5% { transform: translate3d(-215px, -115px, 0) rotateZ(15deg); }
    60% { transform: translate3d(150px, 0, 0) rotateZ(-5deg); }
    72% { transform: translate3d(305px, 415px, 0) rotateZ(5deg); }
    100% { transform: translate3d(305px, 415px, 0) rotateZ(5deg); }
  }
  @keyframes elfboard2 {
    0% { transform: translate3d(-1650px, -150px, 0) rotateZ(5deg); }
    4% { transform: translate3d(-1650px, -150px, 0) rotateZ(5deg); }
    20% { transform: translate3d(-1060px, -10px, 0) rotateZ(-15deg); }
    40% { transform: translate3d(-500px, -50px, 0) rotateZ(15deg); }
    55% { transform: translate3d(0, 0, 0) rotateZ(-5deg); }
    70% { transform: translate3d(410px, 430px, 0) rotateZ(5deg); }
    100% { transform: translate3d(410px, 430px, 0) rotateZ(5deg); }
  }
`;
