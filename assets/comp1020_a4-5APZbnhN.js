const d=`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>تقرير إغلاق الوردية</title>
<style>
@page{size:A4 portrait;margin:0}
*{box-sizing:border-box}
body{margin:0;background:#eee;color:#202124;font:13px/1.55 Tahoma,Arial,sans-serif;font-variant-numeric:tabular-nums}
main{background:white;max-width:210mm;margin:auto;padding:12mm}
header,footer,.row,h2,.delivery{display:flex;align-items:center;justify-content:space-between;gap:3mm}
header{border-bottom:2px solid;padding-bottom:4mm}
header img{width:26mm;height:14mm;object-fit:contain}
header div:first-of-type{flex:1}
header div:last-child{text-align:left}
h1,h2,p,dl,dd{margin:0}
h1{font-size:20px}
h2{margin:6mm 0 2mm;font-size:16px;break-after:avoid}
small,dt,footer{color:#555;font-size:11px;font-weight:400}
bdi{direction:ltr;white-space:nowrap}
dl,.summary,.details{display:grid;gap:3mm 5mm}
dl{grid-template-columns:repeat(3,minmax(0,1fr));margin:4mm 0}
dd,header{overflow-wrap:anywhere}
dd{font-weight:bold}
.summary{grid-template-columns:repeat(3,1fr);padding:4mm 0;border-block:1px solid #aaa;background:#f3f3f3;text-align:center}
.summary div+div{border-inline-start:1px solid #ccc}
.summary bdi{display:block;font-weight:bold;font-size:20px}
table{width:100%;border-collapse:collapse;table-layout:fixed}
th,td{padding:2.6mm 2mm;text-align:center;border-bottom:1px solid #ccc}
th:first-child{text-align:right;width:34%;overflow-wrap:anywhere}
td{direction:ltr}
thead,.total{background:#eee}
.total{font-weight:bold;border-top:2px solid #555}
.neg{color:#912121;font-weight:bold}
.pos{color:#166044;font-weight:bold}
.details{grid-template-columns:1fr 1fr;gap:9mm}
.row{border-bottom:1px dotted #ccc;padding:1.4mm 0}
.delivery{margin-top:6mm;padding:4mm;border:1.5px solid #444;border-inline-start-width:5px}
.delivery strong{font-size:23px}
footer{margin-top:6mm;border-top:1px solid #bbb;padding-top:2mm}
tr,.delivery,.details,.summary,dl{break-inside:avoid}
@media print{body{background:white;print-color-adjust:exact;-webkit-print-color-adjust:exact}}
</style>
</head>
<body>
<main>
<header>
  {{#logo}}<img src="{%logo%}" alt="">{{/logo}}
  <div><b>{%company_name%}</b><br><small dir="ltr">{%company_nameE%}</small></div>
  <div><h1>تقرير إغلاق الوردية</h1><bdi>{%CashairSID%}</bdi></div>
</header>
<dl>
  <div><dt>الفرع</dt><dd>{%CashairSstore%}</dd></div>
  <div><dt>نقطة البيع</dt><dd>{%CashairScID%}</dd></div>
  <div><dt>المستخدم</dt><dd>{%CashairSU%}</dd></div>
  <div><dt>بداية الوردية</dt><dd><bdi>{%CashairSstart%}</bdi></dd></div>
  <div><dt>نهاية الوردية</dt><dd><bdi>{%CashairSend%}</bdi></dd></div>
  <div><dt>الفواتير</dt><dd>{%CashairSunit%} بيع · {%CashairSunitR%} مرتجع</dd></div>
</dl>
<section class="summary">
  <div>صافي المبيعات<bdi>{%CashairSubTotal%}</bdi></div>
  <div>عهدة البداية<bdi>{%CashairSopen%}</bdi></div>
  <div>النقد الفعلي في الدرج<bdi>{%CashairSclose%}</bdi></div>
</section>
<h2 id="methods">جدول مطابقة وسائل الدفع <small>المبالغ بعملة {%currency_code%}</small></h2>
<table aria-labelledby="methods">
<thead><tr><th scope="col">وسيلة الدفع</th><th scope="col">المتوقع</th><th scope="col">الفعلي</th><th scope="col">الفرق</th></tr></thead>
<tbody>
{% for row in items %}
<tr><th scope="row">{%row.name%}</th><td>{%row.expected%}</td><td>{%row.actual%}</td><td class="{%row.sign%}">{%row.difference%}</td></tr>
{% endfor %}
<tr class="total"><th scope="row">الإجمالي</th><td>{%expectedTotal%}</td><td>{%actualTotal%}</td><td class="{%resultClass%}">{%totalDifference%}</td></tr>
</tbody>
</table>
<div class="row"><small>الفرق = الفعلي − المتوقع</small><b class="{%resultClass%}">{%resultLabel%}</b></div>
<section class="details">
  <div><h2>تفاصيل المبيعات</h2>
    <div class="row">إجمالي المبيعات<bdi>{%CashairStotal%}</bdi></div>
    <div class="row">الخصومات<bdi>{%CashairDIS%}</bdi></div>
    <div class="row">المردودات<bdi>{%CashairRChange%}</bdi></div>
    <div class="row">الضريبة المشمولة<bdi>{%salesVat%}</bdi></div>
    <div class="row">المبيعات الآجلة<bdi>{%creditSales%}</bdi></div>
  </div>
  <div><h2>حركة الصندوق</h2>
    <div class="row">المقبوضات النقدية<bdi>{%CashairPAID%}</bdi></div>
    <div class="row">المردودات النقدية<bdi>{%CashairRCASH%}</bdi></div>
    <div class="row">المصروفات النقدية<bdi>{%CashairRTN%}</bdi></div>
    <div class="row">رصيد الدرج المتوقع<bdi>{%CashairNet%}</bdi></div>
    <div class="row">فرق النقد<bdi>{%cashDifference%}</bdi></div>
  </div>
</section>
<section class="delivery">
  <div><b>المبلغ المطلوب تسليمه</b><br><small>النقد الفعلي في الدرج بعد خصم عهدة البداية</small>
    {{#floatShortfall}}<p class="neg">ينقص العهدة <bdi>{%floatShortfall%}</bdi></p>{{/floatShortfall}}
  </div>
  <strong><bdi>{%handover%} {%currency_code%}</bdi></strong>
</section>
<footer><span>{%company_address%}</span><bdi>{%company_phone%}</bdi></footer>
</main>
</body>
</html>
`;export{d as default};
