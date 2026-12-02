const n=`<div id="barcode_template" class="mceEditable" readonly="readonly" style="padding: 0px 0px 0px 0px; margin: 20px auto 0px; background-color: #ffffff; margin-bottom: 20px;">
<div style="font-family: Tahoma, Arial, sans-serif; direction: rtl; line-height: 1.55;">
<div style="background: #fff; box-sizing: border-box; width: 100%; max-width: 700px; margin: auto; padding: 1px; border: 1px solid #bbb;">
<div style="padding: 20px; border: 2px solid #bbb; position: relative;">
<table style="width: 100%; margin-bottom: 10px;">
<tbody>
<tr>
<td style="width: 50%; vertical-align: top;">
<div style="text-align: right; margin-bottom: 8px;"><img src="{%logo%}" alt="شعار الشركة" style="display: block; max-width: 150px; max-height: 70px; width: auto; height: auto; object-fit: contain;" /></div>
<h3 style="margin-top: 0px; margin-bottom: 0px;"><span class="mceNonEditable">{%business_name%}<br /><span style="font-size: 10pt;">&nbsp;{{#site_bn1}} {{site_bn1_label}}: {{site_bn1}} {{/site_bn1}} </span></span></h3>
</td>
<td style="width: 50%; text-align: left;">
<h3 style="text-decoration: underline; margin-top: 0px; margin-bottom: 0px;">سند قبض</h3>
<p style="direction: rtl; margin-top: 5px;"><strong>رقم:</strong>&nbsp;<span class="mceNonEditable">{%expense_id%}&nbsp; </span></p>
</td>
</tr>
</tbody>
</table>
<div style="overflow: hidden;">
<p style="display: flex; gap: 8px; align-items: baseline; margin: 0; padding: 6px 0; border-bottom: 1px solid #bbb;"><strong style="flex: 0 0 auto;">استلمنا من السيد:</strong><span style="flex: 1; font-weight: 700; text-align: right; overflow-wrap: anywhere;">{%client_bussiness_name_or_journal_name%}</span></p>
<p style="margin: 0px;"><strong>مبلغ وقدره:</strong>&nbsp;<span class="mceNonEditable">{%amount%} &nbsp; &nbsp; &nbsp; &nbsp;<strong>فقط:</strong>&nbsp;<span class="mceNonEditable">{%spelled_amount%} </span></span></p>
<p style="margin: 0px;"><strong>بتاريخ:</strong>&nbsp;<span class="mceNonEditable">{%date%}&nbsp; </span></p>
<p style="margin: 0px;"><strong style="vertical-align: top;">وذلك مقابل:</strong>&nbsp;<span style="display: inline-block; white-space: pre-line;" class="mceNonEditable">{%note%}&nbsp; </span></p>
<table style="width: 100%; text-align: center; margin: 0px; margin-top: 20px;">
<tbody>
<tr>
<td style="width: 50%;"><span style="text-decoration: underline;">توقيع المستلم </span></td>
<td style="width: 50%;"><span style="text-decoration: underline;">أمين الصندوق </span></td>
</tr>
<tr>
<td style="width: 50%;"><span style="color: #bbb;">..................... </span></td>
<td style="width: 50%;"><span style="color: #bbb;">..................... </span></td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
</div>
</div>`;export{n as default};
