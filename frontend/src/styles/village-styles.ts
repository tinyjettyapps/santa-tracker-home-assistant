/* Stage, hill layers, skiers (layer 2) and square props (layer 4), ported from the site's modvil village SCSS. */
import { css } from "lit";

export const villageStyles = css`
  :host {
    position: absolute;
    inset: 0;
    overflow: hidden;
    background: #fff8bd;
  }
  .stage {
    position: absolute;
    left: 0;
    top: 0;
    width: 2040px;
    height: 1050px;
    transform-origin: 0 0;
    background: linear-gradient(180deg, #00c1f2 0%, #b4e5e6 17.71%, #fff8bd 41.67%);
  }
  .layer {
    position: absolute;
    inset: 0;
    background: transparent center bottom / 2040px no-repeat;
    overflow: hidden;
  }
  .layer div {
    background-repeat: no-repeat;
  }
  .layer1 { background-image: var(--img-1); }
  .layer2 { background-image: var(--img-2); }
  .layer3 { background-image: var(--img-3); }
  .layer4 { background-image: var(--img-4); }

  .elfski1,
  .elfski2 {
    position: absolute;
    width: 58px;
    height: 67px;
    animation: elfski 5000ms infinite linear forwards;
  }
  .elfski1 { top: 130px; left: calc(50% + 1040px); background-image: var(--img-elfski1); }
  .elfski2 { top: 110px; left: calc(50% + 1050px); background-image: var(--img-elfski2); animation-delay: 80ms; }
  @keyframes elfski {
    0% { transform: translate3d(0, 0, 0) rotateZ(10deg); }
    30% { transform: translate3d(-500px, 20px, 0) rotateZ(0deg); }
    40% { transform: translate3d(-750px, 190px, 0) rotateZ(0deg); }
    50% { transform: translate3d(-1000px, 260px, 0) rotateZ(10deg); }
    100% { transform: translate3d(-2150px, 260px, 0) rotateZ(10deg); }
  }

  .waterspout { position: absolute; width: 117px; height: 132px; left: calc(50% - 55px); top: 607px; overflow: hidden; }
  .waterspout-bottom {
    position: absolute; width: 9px; height: 79px; left: 53px; top: 54px;
    background-image: var(--img-waterspout-bottom);
    animation: waterspout-bottom 5000ms infinite ease-in-out;
  }
  .waterspout-top {
    position: absolute; width: 116px; height: 82px; left: 0; top: 0;
    background-image: var(--img-waterspout-top);
    animation: waterspout-top 5000ms infinite ease-in-out;
  }
  @keyframes waterspout-bottom {
    0%, 100% { transform: translate3d(0, 130px, 0) scale(0.6); }
    30%, 80% { transform: translate3d(0, 0, 0) scale(1); }
  }
  @keyframes waterspout-top {
    0%, 100% { transform: translate3d(0, 145px, 0) scale(0, 0) rotateZ(5deg); }
    33%, 50%, 70% { transform: translate3d(0, 0, 0) scale(1, 1) rotateZ(-5deg); }
    40%, 60%, 80% { transform: translate3d(0, 5px, 0) scale(1, 1) rotateZ(5deg); }
  }

  .snowman-build { position: absolute; width: 122px; height: 188px; left: calc(50% + 20px); top: 807px; }
  .snowman-build-bottom,
  .snowman-build-top { position: absolute; inset: 0; background-size: contain; }
  .snowman-build-bottom { background-image: var(--img-snowman-build-bottom); }
  .snowman-build-top {
    background-image: var(--img-snowman-build-top);
    animation: heavy-snow 7000ms infinite ease-in-out;
  }
  @keyframes heavy-snow {
    0%, 100% { transform: translate3d(0, 3px, 0) rotateZ(0deg); }
    50% { transform: translate3d(-20px, 11px, 0) rotateZ(-30deg); }
  }

  .peekaboo { position: absolute; top: 619px; left: calc(50% - 506px); width: 108px; height: 161px; }
  .peekaboo-elf {
    position: absolute; width: 73px; height: 95px; top: 11px; background-size: contain;
    background-image: var(--img-tree-elf);
    animation: peekaboo 8000ms infinite ease-in-out;
  }
  .peekaboo-tree {
    position: absolute; width: 98px; height: 161px; left: 12px; background-size: contain;
    background-image: var(--img-tree);
  }
  @keyframes peekaboo {
    0%, 50%, 100% { transform: translate3d(20px, 28px, 0) rotateZ(39deg); }
    10% { transform: translate3d(0, 0, 0) rotateZ(0deg); }
    60% { transform: translate3d(53px, 0, 0) rotateZ(40deg); }
  }

  @media (prefers-reduced-motion: reduce) {
    .stage *,
    .stage *::after {
      animation-play-state: paused !important;
    }
  }
`;
