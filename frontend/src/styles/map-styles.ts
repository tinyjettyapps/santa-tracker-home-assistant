/* Map palette from the spec (site colours re-derived for Natural Earth); fixed in dark mode. */
import { css } from "lit";

export const mapStyles = css`
  :host {
    position: absolute;
    inset: 0;
    overflow: hidden;
    background: #8ddfdc;
    font-family: var(--ha-font-family-body, Roboto, sans-serif);
  }
  svg {
    position: absolute;
    inset: 0;
  }
  .trail {
    fill: none;
    stroke: #22a528;
    stroke-width: 2;
    stroke-linecap: round;
  }
  .label,
  .pin,
  .marker,
  .cloud,
  .next {
    position: absolute;
    left: 0;
    top: 0;
    pointer-events: none;
    white-space: nowrap;
  }
  .label {
    translate: -50% -50%;
    font-size: 11px;
    line-height: 14px;
    color: #666666;
  }
  .label.ocean {
    font-size: 12px;
    color: #6da09d;
    letter-spacing: 2px;
  }
  .marker {
    width: 15px;
    height: 18px;
    translate: -50% -100%;
  }
  .cloud {
    width: 110px;
    translate: -50% -50%;
  }
  .pin {
    translate: -50% -100%;
  }
  .next {
    translate: -50% calc(-100% - 10px);
    background: white;
    color: #333333;
    font-size: 11px;
    font-weight: 500;
    padding: 2px 6px;
    border-radius: 4px;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  }
`;
