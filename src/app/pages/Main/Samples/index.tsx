"use client";

import styles from "@/src/app/pages/Main/Samples/index.module.scss";
import Image from "next/image";
import Link from "next/link";
import Button from "@/src/app/ui/atoms/Button";
import { templates } from "./templates";

export default function Samples() {
  const handleClickDetail = () => {};
  return (
    <div className={styles.container}>
      <div className={styles.title}>
        <p>Template</p>
        <div className={styles.desc}>
          <p>制作を依頼したいテンプレートを選んで問い合わせてください</p>
          <p>* 紹介ページは1ページ増えるごとに10000円が追加されます</p>
          <p>* 仕様により制作金額が増えることがあります</p>
        </div>
      </div>

      <div className={styles.template_wrap}>
        {templates.map((template) => (
          <Link
            key={template.href}
            href={template.href}
            className={styles.template_item}
            target="_blank"
          >
            <Image src={template.imgSrc} alt={template.alt} />
            <div className={styles.overlay}></div>
            <div className={styles.template_name}>
              <p>{template.name}</p>
              <p>製作費: {template.price}</p>
              <p>サーバー代: {template.serverCost}</p>
            </div>
            <Button
              buttonName="詳細を見る"
              onClick={handleClickDetail}
              type="tertiary"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}