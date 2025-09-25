import './css/all.css'
import 'bootstrap'
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos';
import 'aos/dist/aos.css';

fetch('../public/O-A0001-001.json').then(function(res){
  console.log(res);
  return res.json();
}).then(function(data){
  console.log(data.cwaopendata.dataset.Station);
  console.log(data.cwaopendata.dataset.Station.length);
  let station = data.cwaopendata.dataset.Station;

  let content = document.querySelector('.content');
  let weatherHTML = '';
  for ( let i=0; i< station.length; i++){
    weatherHTML += `<div class="weather-item">
              <div class="d-flex justify-content-between mb-3">
                <div>
                  <p class="city m-0">${station[i].StationName}</p>
                  <p class="time m-0">${station[i].ObsTime.DateTime}</p>
                </div>
                <h6 class="current-temp">${station[i].WeatherElement.AirTemperature}</h6>
              </div>
              <div class="d-flex justify-content-between align-items-center">
                <p class="status m-0">${station[i].WeatherElement.Weather}</p>
                <div class="status-icon">
                  <i class="bi bi-cloud-moon-fill"></i>
                </div>
              </div>
            </div>`
  }
  content.innerHTML = weatherHTML;
})
