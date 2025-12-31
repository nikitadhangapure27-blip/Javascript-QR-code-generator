var qrText = document.querySelector('#qrText')
var btnAction = document.querySelector('#btn-action')
var qrCode = document.querySelector('#qr-code')

btnAction.addEventListener('click',async()=>{
    if(qrText.value === ''){
        alert('Enter text or website or name to generate QR Code !!')
        return
    }
qrCode.src=`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrText.value}`
})
