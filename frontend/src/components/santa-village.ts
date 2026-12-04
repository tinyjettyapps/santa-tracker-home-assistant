/* Santa's Village scene: markup follows the site's modvil-village element (layers 1-4 and their elves). */
import { html, LitElement, type TemplateResult } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { asset } from "../assets";
import { villageFit } from "../core/village";
import { villageStyles } from "../styles/village-styles";
import { villageRiderStyles } from "../styles/village-rider-styles";
import { villageGlitchStyles } from "../styles/village-glitch-styles";

const IMAGES = [
  "1", "2", "3", "4", "elf-glitch-front", "elfbike1", "elfbike2", "elfbike3", "elfbike4", "elfbike5",
  "elfbike6", "elfboard1", "elfboard2", "elfchair", "elfchair-wheel", "elfski1", "elfski2",
  "snowman-build-bottom", "snowman-build-top", "tree", "tree-elf", "waterspout-bottom", "waterspout-top",
];
const GLITCH_ON_MS = 5000;
const GLITCH_OFF_MS = 10000;

const imageVars = Object.fromEntries(IMAGES.map((n) => [`--img-${n}`, `url("${asset(`village/${n}.svg`)}")`]));
const riders = ["elfbike4", "elfbike6", "elfbike2", "elfbike3", "elfbike5", "elfbike1", "elfchair", "elfboard1", "elfboard2"];

export class SantaVillage extends LitElement {
  static styles = [villageStyles, villageRiderStyles, villageGlitchStyles];
  static properties = { width: { attribute: false }, height: { attribute: false }, glitch: { state: true } };

  width = 0;
  height = 0;
  glitch = false;
  private timer?: number;

  connectedCallback(): void {
    super.connectedCallback();
    this.scheduleGlitch();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearTimeout(this.timer);
    this.timer = undefined;
  }

  private scheduleGlitch(): void {
    this.timer = window.setTimeout(
      () => {
        this.glitch = !this.glitch;
        this.scheduleGlitch();
      },
      this.glitch ? GLITCH_ON_MS : GLITCH_OFF_MS,
    );
  }

  protected render(): TemplateResult {
    const fit = villageFit(this.width, this.height);
    const stage = { ...imageVars, transform: `translate(${fit.x}px, ${fit.y}px) scale(${fit.scale})` };
    return html`<div class="stage" style=${styleMap(stage)}>
      <div class="layer layer1"></div>
      <div class="layer layer2">
        <div class="elfski1"></div>
        <div class="elfski2"></div>
      </div>
      <div class="layer layer3">
        <div class="elf-glitch ${this.glitch ? "glitch" : ""}">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
        ${riders.map((r) => html`<div class=${r}></div>`)}
      </div>
      <div class="layer layer4">
        <div class="peekaboo">
          <div class="peekaboo-elf"></div>
          <div class="peekaboo-tree"></div>
        </div>
        <div class="waterspout">
          <div class="waterspout-bottom"></div>
          <div class="waterspout-top"></div>
        </div>
        <div class="snowman-build">
          <div class="snowman-build-bottom"></div>
          <div class="snowman-build-top"></div>
        </div>
      </div>
    </div>`;
  }
}

if (!customElements.get("santa-village")) {
  customElements.define("santa-village", SantaVillage);
}
