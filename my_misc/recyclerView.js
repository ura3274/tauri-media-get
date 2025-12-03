class VirtualList {
  constructor({ container, itemHeight, itemCount, renderItem }) {
    this.container = container;
    this.itemHeight = itemHeight;
    this.itemCount = itemCount;
    this.renderItem = renderItem;

    this.visibleCount = Math.ceil(container.clientHeight / itemHeight) + 2;

    this.items = [];

    this.container.style.height = "400px";
    this.container.style.position = "relative";

    this.scroller = document.createElement("div");
    this.scroller.style.height = itemCount * itemHeight + "px";
    container.appendChild(this.scroller);

    for (let i = 0; i < this.visibleCount; i++) {
      const div = document.createElement("div");
      div.className = "item";
      div.style.height = itemHeight + "px";
      this.items.push(div);
      container.appendChild(div);
    }

    container.addEventListener("scroll", () => this.update());
    this.update();
  }

  update() {
    const scrollTop = this.container.scrollTop;
    const firstIndex = Math.floor(scrollTop / this.itemHeight);

    for (let i = 0; i < this.visibleCount; i++) {
      const index = firstIndex + i;
      const item = this.items[i];

      if (index >= this.itemCount) {
        item.style.display = "none";
        continue;
      }

      item.style.display = "block";
      item.style.top = index * this.itemHeight + "px";

      this.renderItem(item, index);
    }
  }
}

//использование

const bigData = Array.from({ length: 10000 }, (_, i) => "Item " + i);

new VirtualList({
  container: document.getElementById("list"),
  itemHeight: 40,
  itemCount: bigData.length,
  renderItem: (div, index) => {
    div.textContent = bigData[index];
  }
});