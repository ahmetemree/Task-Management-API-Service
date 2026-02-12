2 yolla ayağa kaldırılabilir.

npm ile başlatma için :
npm install 
npm run dev

docker ile : 
docker-compose up -d



Sunucu varsayılan olarak `http://localhost:3000` adresinde ayağa kalkar. PORT environment variable ile değiştirilebilir isteğe bağlı olarak.



                                         API

## POST /tasks

Yeni bir task oluşturur.

Request body:

```json
{
  "title": "Raporu hazirla",
  "completed": false
}
```

- `title` (string, zorunlu): Task başlığı.
- `completed` (boolean, opsiyonel): Varsayılan `false`.

Başarılı response (201):

```json
{
  "id": "uuid",
  "title": "Raporu hazirla",
  "completed": false,
  "createdAt": "2025-02-12T12:00:00.000Z"
}
```

Validation hatası durumunda 400 döner. DTO'lar sayesinde gelen API request'indeki fieldlar valide edilir:

```json
{
  "errors": ["title is required and must be a string"]
}
```

### GET /tasks

Tüm taskları listeler. Response olarak bir Task dizisi döner.

## Test

Test tarafında Jest kullandım. Daha önce çok fazla deneyimim yoktu ama describe/it yapısı ve expect ile assertion yazma süreci oldukça pratik oldu. Olası edge case'leri de (boş title, yanlış tip, eksik alan gibi) testlere dahil ettim.



npm test komutu ile tüm testler tek seferde runlanabilir.




Testler `tests/` klasörü altında. Hem unit test hem integration test yazdım. Service katmanını izole olarak unit test ile test ettim, endpoint'leri de supertest ile integration test olarak test ettim.

docker build -t task-api .
docker run -p 3000:3000 task-api


Durdurmak için:

Eğer compose ile başlatıldıysa: 

docker-compose down

Yoksa terminalden servis durdurulabilir.


## Proje Yapısı

```
src/
  models/         Task interface tanımları
  dtos/           Request validation ve veri transfer nesneleri
  store/          In-memory veri katmanı
  services/       İş mantığı
  controllers/    HTTP request/response işlemleri
  routes/         Endpoint tanımları
  middlewares/    Error handling
  app.ts          Express uygulamasını oluşturan factory fonksiyonu
  server.ts       Giriş noktası
tests/            Unit ve integration testleri
```

Katmanlı bir yapı tercih ettim. Store, service ve controllerı birbirinden ayrı sorumluluklar taşıyacak şekilde tasarlamayı seçtim. Store veri erişimini, service iş mantığını, controller ise HTTP katmanını yönetiyor. Bu şekilde her katman bağımsız olarak test edilebilir durumda. Aslında birbirlerine dependent olmayacak şekilde design ettim.


app.ts'i bir factory fonksiyonu olarak tasarladım. Böylece testlerde her seferinde temiz bir store ile yeni bir uygulama oluşturabiliyorum, testler birbirini etkilemiyor.

## Notlar

Projeyi yazarken önce API'nin hangi katmanlardan oluşacağına karar verdim. Model, DTO, store, service, controller şeklinde bir akış belirledim. Her katmanı ayrı ayrı yazdıktan sonra testleri ekledim. Validation kısmı için class-validator kullanmayı düşündüm ama projenin boyutuna göre elle yazmak daha mantıklı geldi. Docker tarafında multi-stage build kullandım, üretim image'ı sadece derlenmiş JS ve production bağımlılıklarını içerecek şekilde konfigüre ettim.

Zorlandığım ve karar aldığım noktalar:

Jest'i TypeScript ile çalıştırmak biraz uğraştırdı. Jest doğrudan TS dosyalarını okuyamıyor, ts-jest preset'i ile çözdüm ama config dosyasındaki roots ve testMatch ayarlarını doğru yapana kadar birkaç deneme yaptım. Hangi klasörde test arayacağını anlamam biraz sürdü.

Validation tarafında class-validator kullanıp kullanmamak konusunda kararsız kaldım. Sonunda projenin kapsamına baktım ve bu kadar küçük bir API için kütüphane eklemek gereksiz olacaktı, DTO içinde elle yazmaya karar verdim. Bu süreç belki biraz zamanımı aldı ama sonuç olarak daha temiz bir kod elde ettiğimi düşünüyorum.

Testlerde en çok uğraştığım konu testlerin birbirini etkilemesiydi. Başta store'u tek bir yerde tanımlamıştım, bir testte eklenen task diğer testte de görünüyordu. Bunu çözmek için app.ts'i factory fonksiyonuna çevirdim ve her test öncesi beforeEach ile temiz bir store oluşturdum. Bu yapıyı oturtmam biraz zaman aldı ama sonuç olarak testler birbirinden tamamen izole çalışıyor hale gelmiş oldu güncel durumda diyebilirim.

AI araçlarından bazı yerlerde faydalandım. Özellikle Dockerfile yapısını hatırlama ve Jest konfigürasyonu konusunda yardım aldım. Kodun genel mimarisini ve akışını kendim kurguladım. Zaten daha öncesinde buna benzer yapılar ve projeler kurgulamıştım o yüzden aslında ben şemayı ve kurguyu tasarladım. İmplemente ederken de aslında kodları yazarken IDE'nin autocomplete özelliğinden faydalandım.

Datayı da memory'de tutmak için aslında array kullandım. Sunucu her kapatılıp açıldığında process yeniden başladığı için bellekteki veri sıfırlanıyor, kalıcı bir storage yok diyebiliriz. Docker compose içerisinde PostgreSQL Database kaldıracaktım aslında ve optional olarak orada store'lamayı düşündüm fakat kullanıcı bakış açısıyla baktığımda belki de kullanıcı database kaldırmak istemeyebilir. Bu yüzden data storage'ı in memory olacak şekilde bıraktım. 

Projeyle alakalı daha fazla sorularınız olursa cevaplamaktan memnuniyet duyarım. İyi çalışmalar dilerim.
