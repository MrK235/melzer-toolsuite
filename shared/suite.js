async function loadTools() {
  const grid = document.querySelector('#tool-grid');
  const error = document.querySelector('#load-error');

  try {
    const response = await fetch('./tools.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const tools = await response.json();
    const fragment = document.createDocumentFragment();

    for (const tool of tools) {
      const link = document.createElement('a');
      link.className = 'tool-card';
      link.href = tool.href;
      link.setAttribute('aria-labelledby', `tool-${tool.id}`);

      const symbol = document.createElement('span');
      symbol.className = 'tool-symbol';
      symbol.setAttribute('aria-hidden', 'true');
      symbol.textContent = tool.symbol;

      const category = document.createElement('span');
      category.className = 'tool-category';
      category.textContent = tool.category;

      const title = document.createElement('h2');
      title.id = `tool-${tool.id}`;
      title.textContent = tool.name;

      const description = document.createElement('p');
      description.textContent = tool.description;

      const action = document.createElement('span');
      action.className = 'tool-action';
      action.setAttribute('aria-hidden', 'true');
      action.textContent = 'Werkzeug öffnen →';

      link.append(symbol, category, title, description, action);
      fragment.append(link);
    }

    grid.replaceChildren(fragment);
  } catch (reason) {
    console.error('MELZER-Werkzeugliste konnte nicht geladen werden.', reason);
    grid.replaceChildren();
    error.hidden = false;
  }
}

loadTools();
