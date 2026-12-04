import { css } from "lit";

export const cardStyles = css`
  :host {
    display: block;
    height: 100%;
  }
  ha-card {
    display: block;
    height: 100%;
    overflow: hidden;
    cursor: pointer;
    border-radius: var(--ha-card-border-radius, 12px);
  }
  .root {
    position: relative;
    width: 100%;
    height: 100%;
    aspect-ratio: 16 / 9;
    container-type: inline-size;
    overflow: hidden;
    background: #8ddfdc;
  }
  santa-sleigh {
    position: absolute;
    left: 0;
    top: 0;
    translate: -50% -50%;
  }
  santa-panel {
    position: absolute;
    left: 12px;
    bottom: 12px;
  }
  .hint {
    padding: 16px;
    font-family: var(--ha-font-family-body, Roboto, sans-serif);
    color: var(--primary-text-color);
  }
`;
