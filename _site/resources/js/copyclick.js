document.addEventListener('DOMContentLoaded', () =>{
document.querySelectorAll('[data-copyclick]').forEach(el => {
  el.addEventListener('click', () => {
    navigator.clipboard.writeText(el.dataset.copyclick).then(() => {
      const old = el.innerHTML;
      el.textContent = 'Copied!';
      setTimeout(() => el.innerHTML = old, 1000);
    });
  });
});
})