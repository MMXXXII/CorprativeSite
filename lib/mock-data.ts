import type { Salon, Excursion, Exhibition, Event as EventType } from "./types"

export const mockSalons: Salon[] = [
  {
    id: "1",
    title: "Музыкальный салон",
    description: "Вечер классической музыки в уютной атмосфере музея",
    date: "2026-01-20",
    location: "Музей театра",
    image: "/classical-music-salon.jpg",
    registrations: [
      {
        id: "r1",
        date: "2026-01-15",
        personCount: 12,
        contactName: "Иванова М.А.",
        contactPhone: "+7 (999) 123-45-67",
      },
      {
        id: "r2",
        date: "2026-01-16",
        personCount: 8,
        contactName: "Петров С.В.",
        contactEmail: "petrov@email.ru",
      },
    ],
  },
  {
    id: "2",
    title: "Вечер романсов",
    description: "Романсы русских композиторов XIX века",
    date: "2026-01-25",
    location: "Малая сцена",
    image: "/romance-evening-concert.jpg",
    registrations: [
      {
        id: "r3",
        date: "2026-01-18",
        personCount: 25,
        contactName: "Сидорова Е.П.",
        contactPhone: "+7 (999) 987-65-43",
      },
    ],
  },
  {
    id: "3",
    title: "Джазовый вечер",
    description: "Лучшие джазовые композиции в исполнении оркестра",
    date: "2026-02-05",
    location: "Главный зал",
    image: "/jazz-concert-evening.jpg",
    registrations: [],
  },
]

export const mockExcursions: Excursion[] = [
  {
    id: "1",
    title: "Экскурсия за кулисы театра",
    description: "Познакомьтесь с закулисной жизнью театра",
    date: "2026-01-22",
    location: "Театр",
    duration: "1.5 часа",
    image: "/theater-backstage-tour.jpg",
    registrations: [
      {
        id: "r4",
        date: "2026-01-10",
        personCount: 15,
        contactName: "Школа №38",
        contactPhone: "+7 (999) 111-22-33",
      },
    ],
  },
  {
    id: "2",
    title: "История театрального костюма",
    description: "Экскурсия по костюмерной мастерской",
    date: "2026-01-28",
    location: "Костюмерная",
    duration: "2 часа",
    image: "/theater-costume-workshop.jpg",
    registrations: [],
  },
]

export const mockExhibitions: Exhibition[] = [
  {
    id: "1",
    title: "Летят журавли",
    description: "Выставка, посвященная легендарному фильму",
    startDate: "2026-01-15",
    endDate: "2026-02-28",
    location: "Фойе главной сцены",
    image: "/cranes-flying-exhibition.jpg",
    registrations: [
      {
        id: "r5",
        date: "2026-01-12",
        personCount: 30,
        contactName: "Университет культуры",
        contactEmail: "culture@uni.ru",
      },
    ],
  },
  {
    id: "2",
    title: "Театральный портрет",
    description: "Фотовыставка известных артистов театра",
    startDate: "2026-02-01",
    endDate: "2026-03-15",
    location: "Галерея второго этажа",
    image: "/theater-portrait-photo-exhibition.jpg",
    registrations: [],
  },
]

export const mockEvents: EventType[] = [
  {
    id: "1",
    title: "Премьера: Антигона",
    description: "Рок-опера по мотивам древнегреческой трагедии",
    date: "2026-01-21",
    time: "19:00",
    location: "Главная сцена",
    image: "/antigone-rock-opera.jpg",
    registrations: [
      {
        id: "r6",
        date: "2026-01-05",
        personCount: 50,
        contactName: "Корпоративная заявка ООО Иркутск",
        contactPhone: "+7 (999) 555-66-77",
      },
    ],
  },
  {
    id: "2",
    title: "Горе от ума",
    description: "Мюзикл по бессмертной комедии Грибоедова",
    date: "2026-02-02",
    time: "18:00",
    location: "Главная сцена",
    image: "/musical-theater-performance.jpg",
    registrations: [],
  },
  {
    id: "3",
    title: "Детский спектакль: Кошкин дом",
    description: "Музыкальная сказка для детей от 4 лет",
    date: "2026-02-08",
    time: "12:00",
    location: "Малая сцена",
    image: "/children-theater-performance.jpg",
    registrations: [],
  },
]
