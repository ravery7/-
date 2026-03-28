const { REST, Routes } = require('discord.js');
const { SlashCommandBuilder } = require("discord.js");

const commands = [

{
 name:'강화',
 description:'무기를 강화합니다'
},

{
  name: "무기판매",
  description: "무기를 판매합니다."
},

{
 name:'상점',
 description:'상점을 엽니다'
},

{
 name: "정보",
 description: "정보를 확인합니다"
},

{
 name: "파산신청",
 description: "파산신청을 진행합니다"
},

new SlashCommandBuilder()
  .setName("공격")
  .setDescription("공격해서 오브젝트를 잡으세요."),

{
 name: "경쟁전",
 description: "돈을 걸고 경쟁전을 합니다",
 options: [
  {
   name: "금액",
   description: "배팅할 금액",
   type: 4,
   required: true
  }
 ]
},

{
 name: "복권",
 description: "복권으로 인생 한방 도전해봐요",
 options: [
  {
   name: "금액",
   description: "배팅할 금액",
   type: 4,
   required: true
  }
 ]
},

{
 name: "훔쳐보기",
 description: "다른 유저의 정보를 확인합니다",
 options: [
  {
   name: "유저",
   description: "확인할 유저",
   type: 6,
   required: true
  }
 ]
},

{
 name:'돈지급',
 description:'개발자 돈 지급',
 options:[
  {
   name:'유저',
   description:'대상',
   type:6,
   required:true
  },
  {
   name:'금액',
   description:'지급할 돈',
   type:4,
   required:true
  }
 ]
},

{
 name:'돈초기화',
 description:'유저 돈 초기화',
 options:[
  {
   name:'유저',
   description:'대상 유저',
   type:6,
   required:true
  }
 ]
},

{
 name:'유저정보초기화',
 description:'유저 데이터 초기화',
 options:[
  {
   name:'유저',
   description:'대상 유저',
   type:6,
   required:true
  }
 ]
},

{
 name:'레벨설정',
 description:'강화레벨 설정',
 options:[
  {
   name:'유저',
   description:'대상',
   type:6,
   required:true
  },
  {
   name:'레벨',
   description:'강화레벨',
   type:4,
   required:true
  }
 ]
},

{
 name: "마루",
 description: "언니를 도와 마루를 돌보고 용돈을 벌어보자"
}

];

const rest = new REST({ version: '10' }).setToken('MTQ4MDU5MjkwNDgwMzA2MTc4Mg.G3DbrO.LcB0SU3pwdxSJPFw-PwkUjKIFHtZrnn1WT7GHQ');

(async () => {
 try {

  console.log('슬래시 명령어 등록 중...');

  await rest.put(
   Routes.applicationCommands('1480592904803061782'),
   { body: commands }
  );

  console.log('등록 완료');

 } catch (error) {
  console.error(error);
 }
})();