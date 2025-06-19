import sample1 from "@/public/imgs/home/01.png";
import heartter from "@/public/imgs/home/heartter.png";
import charistian from "@/public/imgs/home/charistian.png";
import donorJudgment from "@/public/imgs/home/donor_judgment.png";

export const templates = [
    {
      href: "/sample/01",
      imgSrc: sample1,
      alt: "sample1",
      name: "01. 紹介サイト",
      price: "10,000円〜",
      serverCost: "500円",
    },
    {
      href: "https://www.heartter.com/",
      imgSrc: heartter,
      alt: "sample2",
      name: "02. SNS",
      price: "相談要",
      serverCost: "課金制",
    },
    {
      href: "https://www.jmdp.or.jp/donor_judgment/",
      imgSrc: donorJudgment,
      alt: "sample3",
      name: "03. 検索システム",
      price: "相談要",
      serverCost: "相談要",
    },
    {
      href: "https://www.charistian.com/ja",
      imgSrc: charistian,
      alt: "sample4",
      name: "04. 組織管理システム",
      price: "相談要",
      serverCost: "相談要",
    },
  ];