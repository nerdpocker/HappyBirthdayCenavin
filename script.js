const btnPlay = document.querySelector('#button .mulai')
const messege = document.querySelector('.messege-box')
const messege1 = document.querySelector('.messege-box1')
const messege2 = document.querySelector('.messege-box2')
const messege2P = document.querySelector('.messege-box2 .pesan p')
const hilang1 = document.querySelector('.hilang1')
const hilang2 = document.querySelector('.hilang2')
const nama = document.querySelectorAll('.nama h2')[0]
const nama1 = document.querySelectorAll('.nama h2')[1]
const waktu = document.getElementById('waktu')
const jam = waktu.querySelector('h1')
const hari = waktu.querySelector('p')
const bg1 = document.querySelector('.background1')
const bg2 = document.querySelector('.background2')
const body = document.querySelector('.body')
const audio = document.querySelector('.audio')

body.classList.add('background1')

const date = new Date()
const hour = String(date.getHours()).padStart(2, '0')
const minutes = String(date.getMinutes()).padStart(2, '0')
const day = date.getDay()
const tgl = date.getDate()
const month = date.getMonth()
const year = date.getFullYear()

hari.innerHTML = `${dayID()}, ${tgl} ${monthID()} ${year}`
jam.innerHTML = `${hour}:${minutes}`


// ================================
// ISI PESAN
// ================================

const pengirim = "Bojo Ayuku ❤️"

const pesan = `Happy birthday, gantengkuu cintakuu. Another year has come for you, and I hope this new chapter brings you so many beautiful things, even the ones you haven't thought of asking for. Selamat mengulang tanggal 25 yang ke 21. Semoga di usia yang baru ini, kamu selalu dikasih kesehatan, ketenangan, dan kemudahan dalam setiap hal yg lagi maupun ingin kamu perjuangkan. Semoga segala urusan urusanmu, tanggung jawabmu, cita-citamu, dan semua hal yg lagi kamu usahakan bisa berjalan dengan baik. Baby, aku juga berdoa semoga kamu selalu dikelilingi hal-hal baik, orang-orang baik, dan kesempatan yg bisa ngebawa kamu makin dekat sama kehidupan yg kamu impikan. I wish you could see yourself the way the people who care about you see you. Kamu udah berusaha sejauh ini, tapi diusahakan jangan terlalu keras sama diri sendiri ya? Ketika ada hal-hal yang belum berjalan sesuai rencana. You don't have to figure everything out all at once. Pelan-pelan aja, ya sayang ya? Aku harap kamu tetap punya banyak alasan untuk merasa bangga sama diri kamu sendiri, bahkan buat pencapaian-pencapaian kecil yg mungkin sering kamu anggap biasa. Aku juga berharapnya kamu nggak kehilangan bagian-bagian kecil dari dirimu yg ngebuat kamu menjadi kamu. Tetep punya rasa penasaran yg besar, tetap berani mencoba hal baru, dan jangan lupa ngasih diri sendiri waktu buat beristirahat. Semoga di umur yg sekarang ini, bisa lebih banyak bawa kebahagiaan buat sayangku, lebih banyak kesempatan daripada keraguan, dan lebih banyak hal yg bisa kamu syukuri. And about us, I'm grateful that I get to celebrate another birthday of yours. Aku tau di tahun ini kita juga nggak full senyum senyum aja, ada strugglenya. Ada hari-hari pas kita mudah buat memahami satu sama lain, ada juga hari-hari pas kita harus belajar lebih banyak tentang cara menghadapi perbedaan dan menjaga perasaan masing-masing. But despite everything, I'm still glad that I get to know you, witness your growth, and share a little part of your days. Lastly, please be kind to yourself, okay? I wish you a life that feels fulfilling, a heart that stays at peace, and countless reasons to look forward to tomorrow. Happy birthday once again, cintakuu selamanya. Here's to another year of you growing, learning, and becoming someone you're proud to be. I'm wishing you nothing but good things, today and in all the days ahead. Maemm enak hari ini yaa, cintaku? Enjoy your birthday, I love you! 🎂❤️`


if (pengirim) {
  nama.innerHTML = pengirim
  nama1.innerHTML = pengirim
} else {
  nama.innerHTML = "Nama Kamu"
  nama1.innerHTML = "Nama Kamu"
}


// ================================
// TOMBOL MULAI
// ================================

btnPlay.addEventListener('click', () => {

  audio.play()

  messege1.style.display = "block"
  messege1.style.transform = "translateX(0)"

  btnPlay.style.display = "none"
  hilang1.style.display = "block"

})


// ================================
// TOMBOL LANJUT
// ================================

hilang1.addEventListener('click', () => {

  messege1.style.display = "none"

  messege2.style.transform = "translateX(0)"

  hilang1.style.display = "none"
  hilang2.style.display = "block"


  Swal.fire({
    imageUrl: "stiker_mylove.gif",
    imageHeight: 120,

    title: 'Tulis nama kamu di sini sayangg',

    html: `
      <input 
        type="text" 
        id="login" 
        class="swal2-input" 
        placeholder="Nama Kamu"
      >
    `,

    confirmButtonText: 'Kirim',
    focusConfirm: false,

    preConfirm: () => {

      const login = Swal
        .getPopup()
        .querySelector('#login')
        .value

      if (!login) {
        Swal.showValidationMessage(
          `Masukin nama kamu sayanggg :(`
        )
      }

      return {
        login
      }
    }

  }).then((result) => {

    // Pastikan user benar-benar memasukkan nama
    if (!result.value || !result.value.login) {
      return
    }

    let i = 0
    const speed = 50

    // ================================
    // PESAN YANG AKAN DIKETIK
    // ================================

    const txt = `Cendutt. ${pesan}`


    // ================================
    // TYPEWRITER
    // ================================

    const typeWriter = () => {

      if (i < txt.length) {

        const kotak = messege2P.parentElement
        const diBawah = kotak.scrollHeight - kotak.scrollTop - kotak.clientHeight < 30

        messege2P.textContent += txt.charAt(i)

        // ikut scroll, kecuali lagi dibaca ke atas
        if (diBawah) kotak.scrollTop = kotak.scrollHeight

        i++

        messege2.classList.remove('kelip')

        hilang2.style.display = "none"

        setTimeout(typeWriter, speed)

      } else {

        messege2.classList.add('kelip')

        body.classList.replace(
          'background1',
          'background2'
        )

        body.classList.add('muncul')

        hilang2.style.display = "block"
      }
    }

    typeWriter()

  })
})


// ================================
// TOMBOL AKHIR
// ================================

hilang2.addEventListener('click', () => {

})
