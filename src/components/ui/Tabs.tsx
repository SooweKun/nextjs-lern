"use client";
import AuthModule from "@/modules/authorization/Module";
import {Tabs, Tab, Card, CardBody} from "@heroui/react";
import dynamic from 'next/dynamic'; 

const LazyRegModule = dynamic(
  () => import('@/modules/registrarion/Module'), 
  {
    loading: () => <p>Загрузка формы регистрации...</p>, 
  }
);

export default function TabsDemo() {
  return (
    <div className="flex w-[500px] h-[550px] flex-col">
      <Tabs aria-label="Options" color="default" classNames={{tabList: "bg-[#1A1A1A]", panel: "h-full"}}>
        <Tab key="auth" title="Авторизация">
          <Card  className="bg-[#1A1A1A] h-full">
            <CardBody>
              <AuthModule />
            </CardBody>
          </Card>
        </Tab>
        <Tab key="reg" title="Регистрация">
          <Card  className="bg-[#1A1A1A] h-full">
            <CardBody>
              <LazyRegModule />
            </CardBody>
          </Card>
        </Tab>
      </Tabs>
    </div>
  );
}
