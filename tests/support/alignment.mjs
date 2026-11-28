// Where a control's contents sit inside it, in pixels from the centre of the box inside its borders (negative is
// high). Labels are lowercase mono, so a label's optical body is its x-height band. A glyph's body is its own box; a
// keycap is measured by its baseline against the label's, since the two read as one line of text.
export const glyphSelector = 'svg, .sg-switch, .sg-dot, .sg-badge';
const keycapSelector = 'kbd, .sg-kbd';

export async function measureCentring(page, selector) {
  return page.$$eval(
    selector,
    (elements, [glyphs, keycaps]) => {
      const canvas = document.createElement('canvas').getContext('2d');
      const xHeightOf = (style) => {
        canvas.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        return canvas.measureText('x').actualBoundingBoxAscent;
      };
      const labelTextNode = (root) => {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
          acceptNode: (node) =>
            node.textContent.trim() && !node.parentElement.closest(`${glyphs}, ${keycaps}`)
              ? NodeFilter.FILTER_ACCEPT
              : NodeFilter.FILTER_REJECT,
        });
        return walker.nextNode();
      };
      const baselineOf = (textNode) => {
        // A probe placed beside the text would become its own flex item in a flex control, so it goes inside a
        // wrapper that takes the text node's place in the layout.
        const wrapper = document.createElement('span');
        const probe = document.createElement('span');
        probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
        textNode.parentNode.insertBefore(wrapper, textNode);
        wrapper.append(probe, textNode);
        const baseline = probe.getBoundingClientRect().top;
        wrapper.replaceWith(textNode);
        return baseline;
      };
      const round = (value) => Math.round(value * 100) / 100;

      return elements
        .filter((element) => element.getClientRects().length)
        .map((element) => {
          const box = element.getBoundingClientRect();
          const boxStyle = getComputedStyle(element);
          const innerTop = box.top + parseFloat(boxStyle.borderTopWidth);
          const innerBottom = box.bottom - parseFloat(boxStyle.borderBottomWidth);
          const centre = (innerTop + innerBottom) / 2;
          const name = `${element.tagName.toLowerCase()}.${[...element.classList].join('.')} "${element.textContent.trim().slice(0, 24)}"`;

          const textNode = labelTextNode(element);
          const labelBaseline = textNode ? baselineOf(textNode) : null;
          const label = textNode
            ? round(labelBaseline - xHeightOf(getComputedStyle(textNode.parentElement)) / 2 - centre)
            : null;
          const keycapText = [...element.children].find((child) => child.matches(keycaps))?.firstChild;
          const keycapBaselineGap = keycapText && textNode ? round(labelBaseline - baselineOf(keycapText)) : null;
          const glyphOffsets = [...element.children]
            .filter((child) => child.matches(glyphs) && child.getClientRects().length)
            .map((child) => {
              const rect = child.getBoundingClientRect();
              return { glyph: child.tagName.toLowerCase(), offset: round((rect.top + rect.bottom) / 2 - centre) };
            });
          return { name, label, glyphs: glyphOffsets, keycapBaselineGap };
        });
    },
    [glyphSelector, keycapSelector],
  );
}
