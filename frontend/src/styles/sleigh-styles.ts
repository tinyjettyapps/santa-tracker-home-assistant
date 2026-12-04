/* Ported from the site's santa-santa.scss (Apache-2.0). */
import { css } from "lit";

export const sleighStyles = css`
  :host {
    display: block;
    pointer-events: none;
  }
  #outer {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 68px;
    height: 84px;
  }
  .presents {
    width: 95px;
    min-width: 95px;
    height: 83px;
    background: transparent center / contain no-repeat;
    filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.25));
  }
  .sleigh {
    filter: drop-shadow(2px 4px 1px rgba(0, 0, 0, 0.25));
    width: 100%;
    height: 100%;
    position: absolute;
  }
  .sleigh div {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background: transparent center no-repeat;
    background-size: 85%;
    will-change: transform;
    animation: tracker-sleigh-bounce 6s infinite ease-in-out;
  }
  .sleigh div.front,
  .sleigh div.back {
    animation-name: tracker-santa-bounce;
  }
  .sleigh.flying div.santa::after {
    content: "";
    background: var(--effects) 50% 0 no-repeat;
    position: absolute;
    left: 0;
    width: 100%;
    top: 66%;
    height: 52%;
    z-index: 1;
  }
  @container (min-width: 768px) {
    #outer {
      width: 102px;
      height: 126px;
    }
    .sleigh {
      filter: drop-shadow(3px 6px 1px rgba(0, 0, 0, 0.25));
    }
  }
  @keyframes tracker-sleigh-bounce {
    0% { transform: translateY(0); }
    10% { transform: translateY(-3px); }
    20% { transform: translateY(3px); }
    30% { transform: translateY(-2px); }
    40% { transform: translateY(2px); }
    55% { transform: translateY(-6px); }
    65% { transform: translateY(7px); }
    80% { transform: translateY(-3px); }
    90% { transform: translateY(3px); }
    100% { transform: translateY(0); }
  }
  @keyframes tracker-santa-bounce {
    0% { transform: translateY(0); }
    10% { transform: translateY(-4px); }
    20% { transform: translateY(4px); }
    30% { transform: translateY(-3px); }
    40% { transform: translateY(3px); }
    55% { transform: translateY(-7px); }
    65% { transform: translateY(8px); }
    80% { transform: translateY(-4px); }
    90% { transform: translateY(4px); }
    100% { transform: translateY(0); }
  }
`;
