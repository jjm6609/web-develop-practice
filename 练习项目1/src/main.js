const box = document.querySelector('.setbox')
const buttons = document.querySelectorAll('.menu-btn')

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const effect = btn.dataset.effect

        if (effect === 'reset') {
            box.className = 'setbox'
            return
        }

        // 每次点击只保留一个效果：先回到基础类，再拼上效果类
        box.className = 'setbox is-' + effect
    })
})
