const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

const oddNum = numbers.filter( num => { return num % 2 === 1})


const movies = [
  {
    title: 'pilgrim',
    score: 90,
    year: 1820
  },
  {
    title: 'progress',

    score: 95,

    year: 1820},
  {
    title: 'passion',

    score: 85,

    year: 1956},
  {
    title: 'jingle',

    score: 60,

    year: 1950}
]

const bestMov = movies.filter(m => m.score > 80).map(m => m.title )

const recentMov = movies.filter(m => m.year > 1900)