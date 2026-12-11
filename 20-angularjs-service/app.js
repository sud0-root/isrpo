var questApp = angular.module('questApp', []);

questApp.factory('dataService', function () {
  return {
    getData: function () {
      return {
        text: 'Какой инструмент лучше подходит для изучения фронтенда?',
        author: 'Сергей Петров',
        date: '14.04.2025',
        answers: [
          { text: 'Обычный JavaScript и работа с DOM', author: 'Анна К.', rate: 4 },
          { text: 'AngularJS', author: 'Дима В.', rate: 3 },
          { text: 'Vue 3', author: 'Лена М.', rate: 5 },
          { text: 'jQuery', author: 'Игорь С.', rate: 1 }
        ]
      };
    }
  };
});

questApp.controller('QuestionController',
  function QuestionController($scope, dataService, $timeout) {
    var promise = $timeout(function () {
      $scope.question = dataService.getData();
    }, 3000);

    $scope.voteUp = function (answer) {
      answer.rate++;
    };

    $scope.voteDown = function (answer) {
      answer.rate--;
    };
  }
);
