// Prepare static markup once during the build, rather than rebuilding it on each visit.
export function rehypeOptimizeArticles() {
  return (tree) => {
    const visit = (node) => {
      if (node.tagName === 'img') {
        node.properties ||= {};
        node.properties.loading = 'lazy';
        node.properties.decoding = 'async';
      }
      if (!node.children) return;
      node.children = node.children.map((child) => {
        visit(child);
        const classes = child.children?.[0]?.properties?.className || [];
        if (child.tagName !== 'pre' || child.properties?.dataLanguage === 'mermaid' || child.properties?.['data-language'] === 'mermaid' || classes.includes('language-mermaid')) return child;
        return { type: 'element', tagName: 'div', properties: { className: ['code-block'] }, children: [child, {
          type: 'element', tagName: 'button', properties: { type: 'button', className: ['code-copy'], ariaLabel: '复制代码', title: '复制代码' }, children: [{
            type: 'element', tagName: 'span', properties: { className: ['material-symbols-outlined'], ariaHidden: 'true' }, children: [{ type: 'text', value: 'content_copy' }],
          }],
        }] };
      });
    };
    visit(tree);
    // Large documents are kept intact for links and find-in-page, but offscreen
    // sections can skip layout and painting until approached.
    if (tree.children.length < 120) return;
    const groups = [];
    let group;
    for (const child of tree.children) {
      if (!group || /^h[1-3]$/.test(child.tagName || '')) {
        group = { type: 'element', tagName: 'section', properties: { className: ['article-section'] }, children: [] };
        groups.push(group);
      }
      group.children.push(child);
    }
    tree.children = groups;
  };
}
