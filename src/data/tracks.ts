import type { Track } from "../types/trackType";
import { getAudio } from "./assets";
import audio_1 from "../assets/audio/Noize MC - Гой Еси.mp3";
import audio_2 from "../assets/audio/Noize MC - Я не сказочник и не фантаст.mp3";
import audio_3 from "../assets/audio/Noize Mc - трава у дома.mp3";

export const tracks = [
  {
    src: audio_2,
    title: "^_^",
    artist: "я сказочник и фантаст",
  },
  {
    src: audio_3,
    title: ":b",
    artist: "трава у дома",
  },
  {
    src: audio_1,
    title: "8)",
    artist: "гой соси",
  },
];

export const audio: Track[] = [
  {
    id: 1,
    title: "безмятежность",
    artist: "шизоняшка",
    file_path: getAudio("26/шизоняшка - безмятежность.mp3"),
  },
  {
    id: 2,
    title: "солдаты",
    artist: "4 пореза на птице",
    file_path: getAudio("26/4_Pozicii_Bruno_-_Soldaty_(SkySound7.com) 2.mp3"),
  },
  {
    id: 3,
    title: "стервенею",
    artist: "янка",
    file_path: getAudio("26/ya_sterveneyu.mp3"),
  },
  {
    id: 4,
    title: "i love my boyfriend",
    artist: "princess chelsea",
    file_path: getAudio("26/Princess Chelsea - I Love My Boyfriend.mp3"),
  },
  {
    id: 5,
    title: "звезды на плечах",
    artist: "хадн дадн",
    file_path: getAudio("26/Хадн дадн - Звёзды на плечах.mp3"),
  },
  {
    id: 6,
    title: "the black cap brotherhood theme",
    artist: "tomas dvorak",
    file_path: getAudio(
      "26/Tom_Dvo_k_Machinarium_Soundtrack_2010_The_Black_Brotherhood_Theme.mp3",
    ),
  },
  // collection_child
  {
    id: 7,
    title: "Пожалуйста только не домой",
    artist: "Автоспорт",
    file_path: getAudio(
      "24/collection_child/Автоспорт_–_Пожалуйста,_только_не_домой.mp3",
    ),
  },
  {
    id: 7,
    title: "daddy",
    artist: "кояn",
    file_path: getAudio("24/collection_child/Korn – Daddy.mp3"),
  },
  {
    id: 7,
    title: "falling away from me",
    artist: "кояn",
    file_path: getAudio("24/collection_child/Korn – Falling Away from Me.mp3"),
  },
  {
    id: 7,
    title: "отчим",
    artist: "ksb murzik",
    file_path: getAudio("24/collection_child/KSB muzic – Отчим.mp3"),
  },
  {
    id: 7,
    title: "подворотня мой дом",
    artist: "#юравернись",
    file_path: getAudio(
      "24/collection_child/Valentin Strykalo – Подворотня - мой дом.mp3",
    ),
  },
  // collection_green
  {
    id: 8,
    title: "A Sudden Chaos",
    artist: "Steve Gabry",
    file_path: getAudio("24/collection_green/Steve Gabry – A Sudden Chaos.mp3"),
  },
  {
    id: 8,
    title: "A Dark Place",
    artist: "Steve Gabry",
    file_path: getAudio("24/collection_green/Steve Gabry – A Dark Place.mp3"),
  },
  {
    id: 8,
    title: "Silent Sorrow",
    artist: "Saya no Uta",
    file_path: getAudio("24/collection_green/Saya no Uta – Silent Sorrow.mp3"),
  },
  {
    id: 8,
    title: "Memories",
    artist: "Steve Gabry",
    file_path: getAudio("24/collection_green/Steve Gabry – Memories.mp3"),
  },
  {
    id: 8,
    title: "A Forgotten Ballad",
    artist: "Steve Gabry",
    file_path: getAudio(
      "24/collection_green/Steve Gabry — The Other Side - A Forgotten Ballad.mp3",
    ),
  },
  {
    id: 9,
    title: "Не хватает",
    artist: "оральные хулиганы",
    file_path: getAudio(
      "25/collection_cigarets/оральные хулиганы – Не хватает.m4a",
    ),
  },
  {
    id: 9,
    title: "Біля берегів моря",
    artist: "plaaaato",
    file_path: getAudio(
      "25/collection_cigarets/plaaaato - Topic – Біля берегів моря.m4a",
    ),
  },
  {
    id: 9,
    title: "Глюки",
    artist: "Zlypni",
    file_path: getAudio("25/collection_cigarets/Zlypni – Глюки.m4a"),
  },
  {
    id: 9,
    title: "розмова без слів 2",
    artist: "headachee",
    file_path: getAudio(
      "25/collection_cigarets/headachee – розмова без слів 2.m4a",
    ),
  },
  {
    id: 10,
    title: "Rusty Lake Family Tune",
    artist: "Victor Butzelaar",
    file_path: getAudio("25/Victor Butzelaar – Rusty Lake Family Tune.mp3"),
  },
  {
    id: 11,
    title: "Kladman",
    artist: "XARAKTER",
    file_path: getAudio("25/XARAKTER for Discord – Kladman.m4a"),
  },
  {
    id: 12,
    title: "Домовитись",
    artist: "XARAKTER",
    file_path: getAudio("25/Xarakter – Домовитись.m4a"),
  },
  {
    id: 13,
    title: "Свобода",
    artist: "гроб",
    file_path: getAudio("25/Егор Летов – Свобода.m4a"),
  },
  {
    id: 14,
    title: " Сталинский костюм",
    artist: "Михаил Елизаров",
    file_path: getAudio("25/Михаил Елизаров - Сталинский костюм.mp3"),
  },
  {
    id: 15,
    title: "gloomy sunday",
    artist: "billie holiday",
    file_path: getAudio("24/Billie_Holiday_-_Gloomy_Sunday.mp3"),
  },
  {
    id: 16,
    title: "Happy Halloween",
    artist: "Junky feat Rin",
    file_path: getAudio("24/Junky_feat._Kagamine_Rin-Happy_Halloween.mp3"),
  },
  {
    id: 17,
    title: "Kichi",
    artist: "Suffer! Suffer!",
    file_path: getAudio("24/Kichi – Suffer! Suffer!.mp3"),
  },
  {
    id: 18,
    title: "Milk_outside_a_bag_of_milk",
    file_path: getAudio("24/Milk_outside_a_bag_of_milk.mp3"),
  },
  {
    id: 19,
    title: "Lovely Arps",
    artist: "Rain World",
    file_path: getAudio("24/Rain World – Lovely Arps.mp3"),
  },
  {
    id: 20,
    title: "Pornography",
    artist: "The Cure",
    file_path: getAudio("24/The Cure – Pornography.mp3"),
  },
  {
    id: 21,
    title: "голобородько толя",
    artist: "птицу ешь?",
    file_path: getAudio("24/Птицу_ЕМЪ_–_Великомученик_Голобородько_Толик.mp3"),
  },
  {
    id: 22,
    title: "Stories",
    artist: "Kuroishi Hitomi",
    file_path: getAudio(
      "26/Kuroishi_Hitomi_Angel_Feather_Voice_Stories_SkySound_cc.mp3",
    ),
  },
  {
    id: 23,
    title: "Главное хотеть",
    artist: "4 позиции бруно",
    file_path: getAudio("27/4-pozicii-bruno-glavnoe-khotet.mp3"),
  },
  {
    id: 24,
    title: "приход архангела",
    artist: "4 позиции бруно",
    file_path: getAudio(
      "27/4_Pozicii_Bruno_-_Prihod_Arhangela_(SkySound7.com).mp3",
    ),
  },
  {
    id: 25,
    title: "где то в небесах",
    artist: "сибирска язва",
    file_path: getAudio("27/Сибирская Язва - Где-то в небесах.mp3"),
  },
  {
    id: 26,
    title: "крысоловы",
    artist: "птицу емъ",
    file_path: getAudio("27/Птицу ЕМЪ - Крысоловы.mp3"),
  },
  {
    id: 27,
    title: "изгиб гитры желтой",
    artist: "птицу емъ",
    file_path: getAudio("27/Птицу ЕМЪ - Изгиб Гитары Жёлтой.mp3"),
  },
];
