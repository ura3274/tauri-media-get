class Adapter {
  constructor(data) {
    this.data = data;
  }

  getItemCount() {
    return this.data.length;
  }

  onBindViewHolder(element, index) {
    element.textContent = this.data[index];
  }

  onCreateViewHolder() {
    const div = document.createElement("div");
    div.className = "item";
    return div;
  }
}

class RecyclerView {
  constructor(root, adapter) {
    this.root = root;
    this.adapter = adapter;
    this.render();
  }

  render() {
    this.root.innerHTML = "";
    const count = this.adapter.getItemCount();

    for (let i = 0; i < count; i++) {
      const el = this.adapter.onCreateViewHolder();
      this.adapter.onBindViewHolder(el, i);
      this.root.appendChild(el);
    }
  }
}

//использование

const data = Array.from({ length: 100 }, (_, i) => "Item " + i);

const adapter = new Adapter(data);
new RecyclerView(document.getElementById("recycler"), adapter);