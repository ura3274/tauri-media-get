export type MyData = {
  id:number;
  title:string;
  image:string;
}

export type DataMap = {
    mapa: Map<string, MyData>
}

export type BtnState = {
    id:number;
    title:string;
    isChecked:boolean;
}

export const myDataList: DataMap[] = [
    {
        mapa: new Map<string, MyData>([
    
            ["Популярные фильмы", {id: 1, title: "hhhhhhhh", image: "film.jpg"}],
            ["Популярные сериалы", {id: 2, title: "hhhhhhhh", image: "serial.jpg"}],
            ["Популярные мультсериалы",{id: 3, title: "hhhhhhhh", image: "mult.jpg"}],
            ["Популярные игры", {id: 4, title: "hhhhhhhh", image: "game.jpg"}],
            ["Популярные сериалы HBO",{id: 5, title: "hhhhhhhh", image: "serial.jpg"}],
    
        ])
    },
    {
        mapa: new Map<string, MyData>([
            ["Новинки фильмов", {id: 6, title: "hhhhhhhh", image: "film.jpg"}],
            ["Популярные фильмы", {id: 7, title: "hhhhhhhh", image: "film.jpg"}],
            ["Лучшее кино 80-90х", {id: 8, title: "hhhhhhhh", image: "film.jpg"}],
            ["Лучшие фильмы нулевых",{id: 9, title: "hhhhhhhh", image: "film.jpg"}],
            ["Фильмы 2010-2020", {id: 10, title: "hhhhhhhh", image: "film.jpg"}],
            ["Фильмы по рейтингу пользователей",{id: 11, title: "hhhhhhhh", image: "film.jpg"}]
        ])
    },
    {
        mapa: new Map<string, MyData>([
            ["Новинки сериалов", {id: 12, title: "hhhhhhhh", image: "serial.jpg"}],
            ["Популярные сериалы", {id: 13, title: "hhhhhhhh", image: "serial.jpg"}],
            ["Популярные сериалы Netflix",{id: 14, title: "hhhhhhhh", image: "serial.jpg"}],
            ["Популярные сериалы Fox",{id: 15, title: "hhhhhhhh", image: "serial.jpg"}],
            ["Сериалы по рейтингу пользователей",{id: 16, title: "hhhhhhhh", image: "serial.jpg"}]
        ])
    },
    {
        mapa:new Map<string, MyData>([
            ["Популярные мультсериалы",{id: 17, title: "hhhhhhhh", image: "mult.jpg"}],
            ["Мультфильмы Pixar", {id: 18, title: "hhhhhhhh", image: "mult.jpg"}],
            ["Мультфильмы Disney", {id: 19, title: "hhhhhhhh", image: "mult.jpg"}],
            ["Мультфильмы по рейтингу пользователей",{id: 20, title: "hhhhhhhh", image: "mult.jpg"}]
        ])
    },
    {
        mapa:new Map<string, MyData>([
            ["Игры", {id: 21, title: "hhhhhhhh", image: "game.jpg"}],
        ])
    }
]

export const BtnData:BtnState[] = [
    {id: 0, title: "Все", isChecked:true},
    {id: 1, title: "Фильмы", isChecked:false},
    {id: 2, title: "Сериалы", isChecked:false},
    {id: 3, title: "Мультфильмы", isChecked:false},
    {id: 4, title: "Игры", isChecked:false},
  ];

