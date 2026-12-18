// Focal points are percentages of the centred square crop.
type Example = [name: string, model: string, file: string, detail: string, x: number, y: number, zoom: number, crop?: number[]]
export type Lesson = { front?:Example[]; views?:{label:string;items:Example[]}[]; gmt?: boolean; fixedPair?: boolean; title: string; folder: string; note: string; items: Example[] }

export const comparisons: Record<string, Lesson> = {
  materials: {
    title: '六种材质的外观',
    folder: 'materials',
    note: '先看表壳与表带，避开盘面颜色的干扰。精钢、白金和铂金在照片中很接近，确认材质还需核对型号和印记。',
    items: [
      ['精钢', '百达翡丽 5711/1A', 'patek-nautilus-5711-steel.jpg', '看银灰色表圈的拉丝面和亮边。', 49, 29, 2],
      ['白金', '百达翡丽 5811/1G', 'white-gold/patek-nautilus-5811-1g.jpg', '看盘面外沿的银白色表圈，与钢款对照。', 45, 29, 1.7],
      ['铂金', '百达翡丽 5960P', 'patek-5960p-platinum.jpg', '看表壳抛光面的反光，照片无法呈现重量。', 45, 38, 1.8],
      ['黄金', '劳力士星期日历型', 'rolex-day-date-yellow-gold.jpg', '观察表链中间链节的暖黄色。', 52, 19, 1.9],
      ['玫瑰金', '百达翡丽 5711/1R', 'rose-gold/patek-nautilus-5711-1r-rose-gold.jpg', '比较表圈和链节的粉铜色调。', 48, 50, 2.5],
      ['陶瓷', '理查米尔 RM 055', 'ceramic/rm-055-white-ceramic.png', '看白色表壳和深色机芯之间的边界。', 50, 20, 1.8]
    ]
  },
  crafts: {
    title: '三种工艺的光影',
    folder: 'craftsmanship/overview',
    note: '沿着表圈看光线如何变化，再把视线移到盘面内部。',
    items: [
      ['拉丝与倒角', '爱彼皇家橡树', 'ap-royal-oak-15202-finishing.jpg', '顺着八角形表圈找拉丝平面与亮边。', 57, 53, 2],
      ['三角坑纹', '劳力士日志型', 'rolex-datejust-116334-fluted-bezel.jpg', '表圈上连续排列的斜面交替反光。', 53, 38, 1.8],
      ['镂空结构', '理查米尔 RM 030', 'rm-030-skeleton-engineering.jpg', '透过盘面观察桥板之间的空隙。', 49, 49, 2.1]
    ]
  },
  date: {
    title: '四种日期显示',
    folder: 'functions/date',
    note: '先分清日期是从窗口读数字，还是沿着指针读刻度。再看窗口上方有没有凸透镜，数字中间有没有分界。',
    items: [
      ['单日历窗', '百达翡丽 5711', 'patek-5711-date.jpg', '3 点位的小窗与盘面齐平。', 70, 42, 3.6],
      ['凸透镜日历', '劳力士日志型', 'rolex-datejust-cyclops.jpg', '留意日期上方凸透镜的轮廓和反光。', 64, 59, 4],
      ['大日历', '双转盘日期显示', 'big-date-panomatic.jpg', '看盘面右下方并排的两位数字。', 66, 63, 3.5],
      ['指针式日历', '百达翡丽 5712/1R-001', '/images/general/functions/power-reserve/patek-5712-1r-power-reserve.jpg', '沿银色短针看外圈，17 和 19 之间的小圆点是 18 日。', 64, 70, 2.75]
    ]
  }
}
