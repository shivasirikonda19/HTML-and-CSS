function signup(){
  if(name.value && email.value && pass.value){
    msg.innerText="🎉 Identity Created Successfully";
  }else{
    msg.innerText="⚠️ Complete all fields";
  }
}