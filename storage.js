localStorage.setItem('name','shiva')
sessionStorage.setItem('name','kumar')
sessionStorage.setItem('name','varma')

document.cookie='name=sirikonda;expires='+new Date(2030,0,1).toUTCString()
document.cookie='lastname=ram;expires='+new Date(2030,0,1).toUTCString()

console.log(document.cookie)