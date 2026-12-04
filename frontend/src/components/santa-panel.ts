/* Green stats panel: template follows the site's modvil-tracker-stats element. */
import { html, LitElement, nothing, type TemplateResult } from "lit";
import { panelStyles } from "../styles/panel-styles";
import { PIN_PATH } from "./icons";
import type { PanelModel } from "../view-model";


const pinIcon = html`<svg width="10" height="13" viewBox="0 0 8 9" fill="none">
  <path d=${PIN_PATH} fill="#FFFEAB" />
</svg>`;

const transitIcon = html`<svg width="13" height="10" viewBox="0 0 13 10" fill="none">
  <path
    d="M0.599609 8.59996H3.19961C4.19961 8.59996 4.99961 7.39995 4.99961 5.99995V5.29996C4.99961 3.89996 5.79961 2.69995 6.79961 2.69995H9.09961"
    stroke="#FFFEAB"
    stroke-width="2.2353"
    stroke-miterlimit="10"
  />
  <path d="M8.39941 5.29996L12.8994 2.69995L8.39941 0.199951V5.29996Z" fill="#FFFEAB" />
</svg>`;

const field = (title: string, value: string, cls = "") =>
  html`<h1 class=${cls}>${title}</h1>
    <h2 class=${cls}>${value}</h2>`;

export class SantaPanel extends LitElement {
  static styles = panelStyles;
  static properties = { model: { attribute: false } };

  model: PanelModel = { kind: "unavailable" };

  protected render(): TemplateResult {
    return html`<div class="outer">${this.body()}</div>`;
  }

  private body(): TemplateResult {
    const m = this.model;
    switch (m.kind) {
      case "unavailable":
        return html`<h2 class="message">Santa's signal is lost</h2>`;
      case "pre_flight":
        return html`<div class="grow">
          ${m.takeoffIn === null ? nothing : field("Takeoff in", m.takeoffIn)}
          ${m.distance === null ? nothing : field("Distance from home", m.distance)}
        </div>`;
      case "landed":
        return html`<div class="grow">${field("Gifts delivered", m.gifts)}</div>
          <hr />
          <h2>See you next year</h2>`;
      case "live":
        return html`<div class="grow">
            ${m.arrival === null ? nothing : field("Arrival", m.arrival, "wide")}
            ${field("Gifts delivered", m.gifts)}
            ${field("Current location", m.distance ? `${m.location} · ${m.distance}` : m.location, "wide")}
          </div>
          <hr />
          <div class="sides grow">
            <div>
              <h1>${m.atStop ? "Current stop" : "Next stop"}</h1>
              <div class="icon">${m.atStop ? pinIcon : transitIcon}<h2>${m.stop}</h2></div>
            </div>
            <div>
              <h1>${m.atStop ? "Departing in" : "Arriving in"}</h1>
              <h2>${m.countdown}</h2>
            </div>
          </div>`;
    }
  }
}

if (!customElements.get("santa-panel")) {
  customElements.define("santa-panel", SantaPanel);
}
