const t=`<div id="barcode_template" class="mceEditable" readonly="readonly" style="padding: 0px 0px 0px 0px; margin: 20px auto 0px; background-color: #ffffff; margin-bottom: 20px;">
<div style="font-family: Tahoma, Arial, sans-serif; direction: rtl; line-height: 1.6; color: #202020;">
<div style="background: #fff; box-sizing: border-box; width: 100%; max-width: 700px; margin: auto; padding: 4px; border: 1px solid #9ca3af; box-shadow: 0 1px 4px rgba(0,0,0,.08);">
<div style="padding: 18px 22px 22px; border: 2px solid #c7cbd1; position: relative;">
<table style="width: 100%; margin-bottom: 16px; border-bottom: 1px solid #d5d8dc; padding-bottom: 12px;">
<tbody>
<tr>
<td colspan="2" style="text-align: center; padding: 0 0 14px;">
<img src="{%logo%}" alt="شعار الشركة" style="display: block; margin: 0 auto; max-width: 100%; max-height: 70px; width: auto; height: auto;" />
</td>
</tr>
<tr>
<td style="width: 50%; vertical-align: top;">
<h3 style="margin: 0; font-size: 16px;">{%business_name%}</h3>
<div style="font-size: 12px; color: #555;">{%site_bn1_label%}: {%site_bn1%}</div>
</td>
<td style="width: 50%; text-align: left;">
<h3 style="text-decoration: underline; margin-top: 0px; margin-bottom: 0px;">سند قبض</h3>
<p style="direction: rtl; margin: 4px 0 0;"><strong>رقم:</strong> <bdi dir="ltr">{%expense_id%}</bdi></p>
</td>
</tr>
</tbody>
</table>
<div style="overflow: hidden;">
<p style="display: flex; gap: 8px; align-items: baseline; margin: 0 0 8px; padding: 8px 0; border-bottom: 1px solid #d5d8dc;"><strong style="flex: 0 0 auto;">استلمنا من السيد:</strong><span style="flex: 1; font-weight: 700; text-align: right; overflow-wrap: anywhere;">{%client_bussiness_name_or_journal_name%}</span></p>
<p style="margin: 0 0 8px;"><strong>مبلغ وقدره:</strong> <bdi dir="ltr" style="font-weight: bold;">{%amount%}</bdi> <span style="padding-inline-start: 8px;">{%spelled_amount%}</span></p>
<p style="margin: 0 0 8px;"><strong>بتاريخ:</strong> <bdi dir="ltr">{%date%}</bdi></p>
<p style="margin: 0;"><strong>وذلك مقابل:</strong> <span style="white-space: pre-line; overflow-wrap: anywhere;">{%note%}</span></p>
</div>
</div>
</div>
</div>
</div>
`;export{t as default};
