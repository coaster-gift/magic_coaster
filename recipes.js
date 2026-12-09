const filters = document.querySelector('.filters');
const filterButtons = [...filters.querySelectorAll('button[data-filter]')];
const recipes = [...document.querySelectorAll('.recipe[data-categories]')];
const recipeCount = document.querySelector('.recipe-count');

function selectFilter(button) {
  const category = button.dataset.filter;
  let visibleCount = 0;

  for (const recipe of recipes) {
    const matches = category === 'all' || recipe.dataset.categories.split(' ').includes(category);
    recipe.hidden = !matches;
    visibleCount += Number(matches);
  }

  for (const filterButton of filterButtons) {
    filterButton.setAttribute('aria-pressed', String(filterButton === button));
  }

  recipeCount.textContent = visibleCount === 1 ? '1 recipe' : `${visibleCount} recipes`;
}

for (const button of filterButtons) {
  button.addEventListener('click', () => selectFilter(button));
}

filters.hidden = false;
