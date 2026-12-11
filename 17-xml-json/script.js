function createRecordBox(title, rows) {
  var box = document.createElement('div');
  box.className = 'record-box';

  var heading = document.createElement('h3');
  heading.textContent = title;
  box.appendChild(heading);

  var list = document.createElement('dl');
  list.className = 'record-list';

  rows.forEach(function (row) {
    var dt = document.createElement('dt');
    dt.textContent = row.label + ':';
    var dd = document.createElement('dd');
    dd.textContent = row.value;
    list.appendChild(dt);
    list.appendChild(dd);
  });

  box.appendChild(list);
  return box;
}

function renderDataCards(containerEl, data) {
  containerEl.innerHTML = '';

  var bookRows = [
    { label: 'Автор', value: data.book.author },
    { label: 'Название', value: data.book.title },
    { label: 'Издательство', value: data.book.publisher },
    { label: 'Город', value: data.book.city },
    { label: 'Год', value: String(data.book.year) }
  ];

  var addr = data.subscriber.address;
  var fullAddress = addr.city + ', ' + addr.street + ', дом ' + addr.building + ', кв. ' + addr.apartment;

  var subscriberRows = [
    { label: 'ФИО', value: data.subscriber.fullName },
    { label: 'Паспорт', value: data.subscriber.passport },
    { label: 'Телефон', value: data.subscriber.phone },
    { label: 'Адрес', value: fullAddress }
  ];

  containerEl.appendChild(createRecordBox('Книга', bookRows));
  containerEl.appendChild(createRecordBox('Абонент телефонной линии', subscriberRows));
}

function loadJsonWithVanillaJs() {
  var target = document.getElementById('js-json-output');
  fetch('data.json')
    .then(function (response) {
      if (!response.ok) {
        throw new Error('Ошибка загрузки data.json: ' + response.status);
      }
      return response.text();
    })
    .then(function (jsonText) {
      var parsedData = JSON.parse(jsonText);
      renderDataCards(target, parsedData);
    })
    .catch(function (err) {
      target.innerHTML = '';
      var p = document.createElement('p');
      p.className = 'error-text';
      p.textContent = err.message;
      target.appendChild(p);
    });
}

function loadJsonWithJquery() {
  var $target = $('#jq-json-output');
  $.getJSON('data.json')
    .done(function (data) {
      renderDataCards($target[0], data);
    })
    .fail(function (jqxhr, textStatus) {
      $target.html('<p class="error-text">Ошибка jQuery $.getJSON: ' + textStatus + '</p>');
    });
}

function loadXmlWithJquery() {
  var $target = $('#xml-output');
  $.ajax({
    url: 'data.xml',
    dataType: 'xml'
  })
    .done(function (xmlDoc) {
      var $xml = $(xmlDoc);
      var $book = $xml.find('book');
      var $sub = $xml.find('subscriber');
      var $addr = $sub.find('address');

      var structured = {
        book: {
          author: $book.find('author').text(),
          title: $book.find('title').text(),
          publisher: $book.find('publisher').text(),
          city: $book.find('city').text(),
          year: $book.find('year').text()
        },
        subscriber: {
          fullName: $sub.find('fullName').text(),
          passport: $sub.find('passport').text(),
          phone: $sub.find('phone').text(),
          address: {
            city: $addr.find('city').text(),
            street: $addr.find('street').text(),
            building: $addr.find('building').text(),
            apartment: $addr.find('apartment').text()
          }
        }
      };

      renderDataCards($target[0], structured);
    })
    .fail(function (jqxhr, textStatus) {
      $target.html('<p class="error-text">Ошибка загрузки XML: ' + textStatus + '</p>');
    });
}

function loadAllData() {
  loadJsonWithVanillaJs();
  loadJsonWithJquery();
  loadXmlWithJquery();
}

$(function () {
  loadAllData();
  $('#btn-reload-data').on('click', loadAllData);
});
