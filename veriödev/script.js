
let kullanicilar = [];
let nextId = 1;

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('kayitFormu');
    const tabloBody = document.querySelector('#kullanicilarTablosu tbody');
    const flashMessage = document.getElementById('flash-message');
    const kayitYokMesaji = document.getElementById('kayit-yok-mesaji');

   

   
    function displayError(fieldId, message) {
        const errorElement = document.getElementById(fieldId + '-error');
        if (errorElement) {
            errorElement.textContent = message;
          
        }
    }

   
    function clearError(fieldId) {
        const errorElement = document.getElementById(fieldId + '-error');
        if (errorElement) {
            errorElement.textContent = '';
        }
    }

    function showFlashMessage(message, type) {
        flashMessage.textContent = message;
        flashMessage.className = `flashes ${type}`;
        flashMessage.style.display = 'block';

        
        setTimeout(() => {
            flashMessage.style.display = 'none';
        }, 5000);
    }

   

    function validateForm(formData) {
        let errors = {};
        
        const ad = formData.get('ad').trim();
        const yas = parseInt(formData.get('yas'));
        const eposta = formData.get('eposta').trim();
        const maas = parseFloat(formData.get('maas'));
        const telefon = formData.get('telefon').trim();
        
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        const phoneRegex = /^\d{10}$/;

      
        if (ad === "") {
            errors['ad'] = 'Ad alanı boş bırakılamaz.';
        }

     
        if (isNaN(yas) || yas < 1 || yas > 139) {
            errors['yas'] = 'Yaş 1 ile 139 arasında olmalıdır.';
        }

       
        if (!emailRegex.test(eposta)) {
            errors['eposta'] = 'Geçerli bir E-posta adresi giriniz.';
        } else if (kullanicilar.some(u => u.eposta === eposta)) {
           
            errors['eposta'] = 'Bu E-posta adresi zaten kayıtlı.';
        }

       
        if (isNaN(maas) || maas <= 0) {
            errors['maas'] = 'Maaş pozitif bir sayı olmalıdır.';
        }

   
        if (!phoneRegex.test(telefon)) {
            errors['telefon'] = 'Telefon 10 haneli sayıdan oluşmalıdır.';
        } else if (kullanicilar.some(u => u.telefon === telefon)) {
         
            errors['telefon'] = 'Bu telefon numarası zaten kayıtlı.';
        }

        return errors;
    }

  
    
    function renderTable() {
        tabloBody.innerHTML = ''; 
        
        if (kullanicilar.length === 0) {
            kayitYokMesaji.style.display = 'block';
            return;
        }
        
        kayitYokMesaji.style.display = 'none';

        kullanicilar.forEach(kullanici => {
            const row = tabloBody.insertRow();
            
            row.innerHTML = `
                <td>${kullanici.id}</td>
                <td>${kullanici.ad}</td>
                <td>${kullanici.yas}</td>
                <td>${kullanici.eposta}</td>
                <td>${kullanici.maas.toFixed(2)} TL</td>
                <td>${kullanici.telefon}</td>
            `;
        });
    }

   

    form.addEventListener('submit', function(event) {
        event.preventDefault(); 

        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

       
        ['ad', 'yas', 'eposta', 'maas', 'telefon'].forEach(clearError);

 
        const errors = validateForm(formData);

        if (Object.keys(errors).length > 0) {
            
            Object.keys(errors).forEach(key => {
                displayError(key, errors[key]);
            });
            showFlashMessage('Lütfen hatalı alanları kontrol edin.', 'error');
        } else {
        
            const yeniKullanici = {
                id: nextId++,
                ad: data.ad,
                yas: parseInt(data.yas),
                eposta: data.eposta,
                maas: parseFloat(data.maas),
                telefon: data.telefon
            };
            
            kullanicilar.push(yeniKullanici);
            
          
            renderTable();
            
           
            form.reset();
            
           
            showFlashMessage('Kayıt başarıyla eklendi!', 'success');
        }
    });

 
    renderTable();
});