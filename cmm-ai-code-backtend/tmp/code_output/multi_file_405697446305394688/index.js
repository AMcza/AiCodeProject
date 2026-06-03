// script.js
const { createApp, ref, computed, watch } = Vue;

// 星期标题
const weekDays = ['一', '二', '三', '四', '五', '六', '日'];

createApp({
  setup() {
    // 当前展示的年月
    const year = ref(new Date().getFullYear());
    const month = ref(new Date().getMonth() + 1); // 1-12

    // 选中的日期 (响应式对象)
    const selectedDate = ref(null); // 格式: { year, month, day }

    // 生成日期网格
    const daysArray = computed(() => {
      const y = year.value;
      const m = month.value;
      const firstDayOfMonth = new Date(y, m - 1, 1);
      // 星期几 (周一=1, 周日=7)
      let startWeekday = firstDayOfMonth.getDay(); // 0=周日, 1=周一...
      if (startWeekday === 0) startWeekday = 7; // 转换: 周日 -> 7

      const daysInMonth = new Date(y, m, 0).getDate();
      const daysInPrevMonth = new Date(y, m - 1, 0).getDate();

      // 今日 (用于高亮)
      const today = new Date();
      const todayY = today.getFullYear();
      const todayM = today.getMonth() + 1;
      const todayD = today.getDate();

      // 选中日期信息
      const sel = selectedDate.value;

      const arr = [];

      // 1. 上月补齐 (startWeekday - 1 个格子)
      const prevMonth = m === 1 ? 12 : m - 1;
      const prevYear = m === 1 ? y - 1 : y;
      for (let i = startWeekday - 1; i > 0; i--) {
        const day = daysInPrevMonth - i + 1;
        const isToday = (prevYear === todayY && prevMonth === todayM && day === todayD);
        const isSelected = sel && (sel.year === prevYear && sel.month === prevMonth && sel.day === day);
        arr.push({
          day,
          empty: false,
          otherMonth: true,
          isToday,
          isSelected,
          year: prevYear,
          month: prevMonth
        });
      }

      // 2. 当前月
      for (let d = 1; d <= daysInMonth; d++) {
        const isToday = (y === todayY && m === todayM && d === todayD);
        const isSelected = sel && (sel.year === y && sel.month === m && sel.day === d);
        arr.push({
          day: d,
          empty: false,
          otherMonth: false,
          isToday,
          isSelected,
          year: y,
          month: m
        });
      }

      // 3. 下月补齐 (补到42格或者到周日)
      const totalCells = Math.ceil(arr.length / 7) * 7;
      const nextMonth = m === 12 ? 1 : m + 1;
      const nextYear = m === 12 ? y + 1 : y;
      let nextDay = 1;
      while (arr.length < totalCells) {
        const isToday = (nextYear === todayY && nextMonth === todayM && nextDay === todayD);
        const isSelected = sel && (sel.year === nextYear && sel.month === nextMonth && sel.day === nextDay);
        arr.push({
          day: nextDay,
          empty: false,
          otherMonth: true,
          isToday,
          isSelected,
          year: nextYear,
          month: nextMonth
        });
        nextDay++;
      }

      return arr;
    });

    // 选中日期文本
    const selectedDateText = computed(() => {
      if (!selectedDate.value) return '';
      const { year: y, month: m, day: d } = selectedDate.value;
      return `${y}年${String(m).padStart(2, '0')}月${String(d).padStart(2, '0')}日`;
    });

    // 选择日期
    function selectDate(dayObj) {
      if (dayObj.empty) return;
      // 如果点击的是其他月份，自动跳转
      if (dayObj.otherMonth) {
        year.value = dayObj.year;
        month.value = dayObj.month;
      }
      // 更新选中 (深拷贝)
      selectedDate.value = {
        year: dayObj.year,
        month: dayObj.month,
        day: dayObj.day
      };
    }

    // 月份切换
    function prevMonth() {
      if (month.value === 1) {
        month.value = 12;
        year.value -= 1;
      } else {
        month.value -= 1;
      }
      // 切换月份后，清空选中（可选：让选中留在原日期？这里保持简单，清空选中更符合直觉）
      selectedDate.value = null;
    }

    function nextMonth() {
      if (month.value === 12) {
        month.value = 1;
        year.value += 1;
      } else {
        month.value += 1;
      }
      selectedDate.value = null;
    }

    return {
      year,
      month,
      weekDays,
      daysArray,
      selectedDate,
      selectedDateText,
      selectDate,
      prevMonth,
      nextMonth
    };
  }
}).mount('#app');