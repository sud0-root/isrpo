var bookCatalogApp = angular.module('bookCatalogApp', []);

bookCatalogApp.controller('CatalogController', function ($scope) {
  $scope.showForm = true;
  $scope.errorMessage = '';

  $scope.books = [
    { title: 'Герой нашего времени', author: 'М. Ю. Лермонтов', year: 2012, read: true },
    { title: 'Евгений Онегин', author: 'А. С. Пушкин', year: 2019, read: false },
    { title: 'Преступление и наказание', author: 'Ф. М. Достоевский', year: 2021, read: false },
    { title: 'Отцы и дети', author: 'И. С. Тургенев', year: 2020, read: true }
  ];

  $scope.newBook = {
    title: '',
    author: '',
    year: ''
  };

  $scope.toggleForm = function () {
    $scope.showForm = !$scope.showForm;
  };

  $scope.addBook = function () {
    var title = ($scope.newBook.title || '').trim();
    var author = ($scope.newBook.author || '').trim();
    var year = parseInt($scope.newBook.year, 10);

    if (!title || !author || isNaN(year) || year < 1000 || year > 2100) {
      $scope.errorMessage = 'Укажите название, автора и корректный год издания.';
      return;
    }

    $scope.books.push({
      title: title,
      author: author,
      year: year,
      read: false
    });

    $scope.newBook = { title: '', author: '', year: '' };
    $scope.errorMessage = '';
  };
});
