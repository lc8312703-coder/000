const actionButton = document.getElementById('actionButton');
const buttonHint = document.getElementById('buttonHint');

actionButton.addEventListener('click', () => {
  // 先加动画类，触发按钮缩放效果
  actionButton.classList.add('is-animated');

  // 改变提示文字，让用户知道按钮有反馈
  buttonHint.textContent = '按钮已经动起来了，页面也更有一点“呼吸感”。';

  // 动画结束后移除类，方便下次再次点击
  window.setTimeout(() => {
    actionButton.classList.remove('is-animated');
  }, 500);
});
