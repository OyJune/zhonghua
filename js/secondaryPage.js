// 轮播图
let spanAll = document.querySelectorAll('.btnbox span');
/**
 * 设置位移(translate(x,y))、透明度(opacity)、z-index
 */
const carouselItems = document.querySelectorAll('.carousel-item');
const leftArrow = document.querySelector('.carousel-arrow.left');
const rightArrow = document.querySelector('.carousel-arrow.right');
let currentIndex = 1; // 默认活跃项为第2张（索引1）
const totalItems = carouselItems.length;
let flag = false;


function updateCarousel(index) {

  carouselItems.forEach(item => {
    if (item.classList.contains('right2')) {
      flag = item.classList.contains('right2');
    }
    if (flag) {
      item.classList.remove('active', 'left', 'right', 'right2');
    } else {
      item.classList.remove('active', 'left', 'right');
    }
  });

  // 标记当前活跃项
  carouselItems[index].classList.add('active');
  // 标记左侧项（循环）
  const leftIndex = (index - 1 + totalItems) % totalItems;
  carouselItems[leftIndex].classList.add('left');
  // 标记右侧项（循环）
  const rightIndex = (index + 1) % totalItems;
  carouselItems[rightIndex].classList.add('right');
  if (flag) {
    // 标记右侧项（循环）
    const rightIndex2 = (index + 2) % totalItems;
    carouselItems[rightIndex2].classList.add('right2');
  }
}

spanAll[0].addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + totalItems) % totalItems;
  updateCarousel(currentIndex);
});

spanAll[1].addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % totalItems;
  updateCarousel(currentIndex);
});


