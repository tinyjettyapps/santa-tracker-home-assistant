/* Ported from the site's modvil-tracker-stats.scss (Apache-2.0); width and narrow collapse added for the card. */
import { css } from "lit";

export const panelStyles = css`
  :host {
    display: block;
    width: 232px;
    max-width: calc(100cqw - 24px);
    font-family: var(--ha-font-family-body, Roboto, sans-serif);
  }
  .outer {
    display: flex;
    flex-flow: column;
    justify-content: center;
    background: #00cc81;
    font-size: 13px;
    line-height: 15px;
    padding: 2px 12px 6px;
    border-radius: 8px;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    box-shadow: 2px 4px 0 rgba(0, 0, 0, 0.125);
  }
  .grow {
    flex-grow: 1;
  }
  h1 {
    font: inherit;
    color: white;
    text-transform: uppercase;
    text-shadow: 0 0 0 rgba(0, 0, 0, 0.125);
    font-weight: bold;
    margin: 6px 0 2px;
    font-size: 11px;
    white-space: nowrap;
  }
  h2 {
    font: inherit;
    color: #eefda5;
    margin: 0;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }
  .icon {
    display: flex;
    align-items: center;
  }
  .icon svg {
    flex: none;
    margin-right: 2px;
  }
  hr {
    height: 1px;
    background: rgba(0, 0, 0, 0.1);
    margin: 4px -4px 4px;
    border: 0;
  }
  .sides {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    text-align: center;
    font-size: 11px;
    line-height: 13px;
  }
  .sides h1 {
    font-weight: 500;
    margin: 3px 0 1px;
    font-size: 9px;
  }
  .sides h2 {
    font-weight: 400;
  }
  .sides > div:first-child {
    text-align: left;
  }
  .sides > div:last-child {
    text-align: right;
  }
  .message {
    margin: 6px 0 2px;
  }
  @container (max-width: 399px) {
    .wide {
      display: none;
    }
  }
`;
