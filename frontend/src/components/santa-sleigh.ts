/* Sleigh sprite stack or chimney presents, following the site's santa-santa element. */
import { html, LitElement, type TemplateResult } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { asset } from "../assets";
import { dirForHeading } from "../core/direction";
import type { Status } from "../core/types";
import { sleighStyles } from "../styles/sleigh-styles";

const url = (path: string) => `url("${asset(path)}")`;

export class SantaSleigh extends LitElement {
  static styles = sleighStyles;
  static properties = { heading: { type: Number }, status: { type: String } };

  heading = 0;
  status: Status = "pre_flight";

  protected render(): TemplateResult {
    if (this.status === "at_stop") {
      const mode = Math.floor(Math.abs(this.heading) % 2);
      return html`<div id="outer">
        <div class="presents" style=${styleMap({ backgroundImage: url(`sleigh/chimney${mode}.gif`) })}></div>
      </div>`;
    }
    const flying = this.status === "flying";
    const dir = flying ? dirForHeading(this.heading) : "s";
    const layer = (part: string) =>
      html`<div class=${part} style=${styleMap({ backgroundImage: url(`sleigh/sleigh-${dir}-${part}.svg`) })}></div>`;
    return html`<div id="outer">
      <div class="sleigh ${flying ? "flying" : ""}" style=${styleMap({ "--effects": url("sleigh/effects.svg") })}>
        ${layer("back")} ${layer("santa")} ${layer("front")}
      </div>
    </div>`;
  }
}

if (!customElements.get("santa-sleigh")) {
  customElements.define("santa-sleigh", SantaSleigh);
}
