import './style.css';

const API_URL =
  'https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-C0032-001?Authorization=CWA-EDF67FED-8CBA-4574-8E99-5C1BD7B10DF8&format=JSON';

document.getElementById('submitBtn').addEventListener('click', async () => {
  const locationInputValue = document.getElementById('location').value;
  const resultEl = document.getElementById('result');
  resultEl.textContent = '載入中...';

  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    const locations = data.records.location;
    const target = locations.find(
      (item) => item.locationName === locationInputValue
    );

    if (!target) {
      resultEl.textContent = '查無資料';
      return;
    }

    let output = `地點：${locationInputValue}\n\n`;
    const reportData = target.weatherElement[0].time.map((item, index) => {
      const timeRange = `${item.startTime} ～ ${item.endTime}`;
      const Wx = target.weatherElement.find((el) => el.elementName === 'Wx')
        .time[index].parameter.parameterName;
      const PoP = target.weatherElement.find((el) => el.elementName === 'PoP')
        .time[index].parameter.parameterName;
      const MinT = target.weatherElement.find((el) => el.elementName === 'MinT')
        .time[index].parameter.parameterName;
      const MaxT = target.weatherElement.find((el) => el.elementName === 'MaxT')
        .time[index].parameter.parameterName;
      const CI = target.weatherElement.find((el) => el.elementName === 'CI')
        .time[index].parameter.parameterName;

      return `【${timeRange}】\n天氣狀況：${Wx}\n溫度：${MinT}～${MaxT}℃\n降雨機率：${PoP}%\n舒適度：${CI}\n`;
    });
    // console.log(reportData);
    resultEl.textContent = output + reportData.join('\n');
  } catch (error) {
    console.error(error);
    resultEl.textContent = '資料獲取失敗，請稍後再試';
  }
});
