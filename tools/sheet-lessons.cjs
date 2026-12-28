// Each situation pairs a model utterance with an observation or a task.
const scenes={
1:[
'Good morning, Mia!|Sabah sınıfa girerken ne söylersin? Aynı arkadaşınla akşam karşılaştığını düşün. Selamlaşmanın hangi kısmı değişir?',
'My name is Ali. I am happy.|Adını söylerken kendini göster. Nasıl hissettiğini söylerken yüz ifadenle bir ipucu ver.',
'Find something blue.|Mavi bir nesne göster. Arkadaşın renk adını değiştirince sınıfta yeni bir nesne bul.',
'I have three pencils.|Kalemleri masaya dizerken yüksek sesle say. Birini kaldırınca sayı sözcüğünü değiştir.',
'This is my bag.|Çantanı göster. İçinden bir eşya çıkar ve son kelimeyi değiştirerek yeniden söyle.',
'This is my friend.|Bir arkadaşının resmini çiz. Resmi gösterirken kimi tanıttığını söyle.',
'Is it a cat?|Bir hayvan sesi çıkar. Arkadaşın sesi duyunca hangi hayvan olduğunu tahmin etsin.',
'Clap your hands!|Önce yönergeyi dinle ve hareketi yap. Sonra hareketi sen göster, arkadaşın İngilizcesini söylesin.'
],
2:[
'Where is my teacher? — In the classroom.|Okula yeni gelen bir çocuk öğretmenini arıyor. “Who?” sorusuna bir kişiyle, “Where?” sorusuna bir yerle cevap verdiğimizi hatırla. Burada öğretmenin adını mı, bulunduğu yeri mi söylemelisin?',
'Show me the red pencil.|Masaya bir kırmızı kalem, bir mavi kalem ve kırmızı bir silgi koy. Sadece rengi dinlersen hangi iki eşya arasında kalırsın?',
'Touch your nose.|Burnuna dokun ve hareketi arkadaşına göster. Ardından yönergedeki son kelimeyi değiştirerek başka bir hareket yaptır.',
'This is my sister.|Bir aile albümünü açtığını düşün. Fotoğraftaki kişiyi tanıtırken “my” sözcüğü o kişiyle bağını gösteriyor.',
'The cat is in the kitchen.|Bir ev planı çizip kediyi mutfağa yerleştir. Kediyi başka odaya taşıyınca hangi sözcüğü değiştirmelisin?',
'Two apples, please.|Manavdaki satıcıya hem ne istediğini hem de kaç tane alacağını söyle. Bir arkadaşın siparişi çizerek kontrol etsin.'
],
3:[
'Our art show is in May.|Okul sergisinin ayını takvimde işaretle. Serginin nerede yapıldığını sormak için “Where”, zamanını sormak için “When” kullan.',
'The book is on the desk.|Kitabı sıranın üzerine koy. Sonra altına taşı. İkinci durumda “on” aynı yeri anlatır mı?',
'I have brown eyes.|Kendi portreni çiz. Göz rengini tarif ederken “have” sözcüğünden sonra önce renk, sonra organ adı geldiğine dikkat et.',
'My brother gets up at seven.|Ailenden iki kişinin sabah saatlerini karşılaştır. Saati değiştirince cümlenin öznesi de değişmek zorunda mı?',
'We feed the chickens every morning.|Çiftlikte sabah yaptığın bir işi resimle anlat. Hayvan adını ve yapılan işi farklı renklerle işaretle.',
'Can I have some water, please?|Biriniz garson, diğeriniz müşteri olsun. İçecek adını değiştirin ve siparişi alan kişi duyduğunu tekrarlasın.'
],
4:[
'May I open the window?|“Open the window.” yönergesi ile bu soruyu karşılaştır. Kimin pencereyi açacağını düşününce izin istemekle emir vermek arasındaki farkı görebilirsin.',
'I am from Italy. I am Italian.|Haritada ülkeyi bul. “From” sonrasında ülke adı, ikinci cümlede ise milliyet bildiren kelime kullanılıyor.',
'I can swim, but I can’t dive.|İki hareketi ayrı ayrı çiz. Hangisinin yapılabildiğini belirlemek için olumsuzluk ekini bul.',
'I like riding my bike.|Bir hobini hareketle anlat. Arkadaşın tahmin edince etkinliğin adını “I like” kalıbına ekle.',
'I leave home at half past eight.|Saatin yelkovanını altıya getir. “Half past” ifadesinden sonraki sayı geçtiğimiz saati gösterir.',
'Put the seed in the cup.|Boş bir bardak ve bir tohum çiz. Yönergedeki eylemi, nesneyi ve nesnenin gideceği yeri ayrı ayrı bul.',
'A baker works in a bakery.|Kişinin yaptığı iş ile çalıştığı yerin yazılışını karşılaştır. Hangisine “Who”, hangisine “Where” ile ulaşırsın?',
'It is rainy. Take your boots.|Hava durumu kartını değiştirerek bavulunu yeniden hazırla. Hangi eşyayı çıkardığını İngilizce söyle.',
'She has long curly hair.|Aynı saç rengine sahip iki kişi çiz. Uzunluk ve biçim bildiren kelimelerle hangisini tarif ettiğini açıkla.',
'Would you like some juice?|Bir içecek ikram et. Arkadaşın önce kabul etsin, sonra aynı teklifi nazikçe reddetsin.'
],
5:[
'Can I join the chess club?|Yeni bir öğrenci okulda satranç oynamak istiyor. “Join” kulübe katılmayı, “play” ise oyunu oynamayı anlatır. “Can I play chess?” sorusuyla öğrencinin isteği nasıl değişir?',
'What time does science start?|Ders programında önce fen bilimleri dersini, sonra başlangıç saatini bul. Dersin hangi gün olduğunu söylemek tek başına bu soruyu cevaplar mı?',
'I usually draw after school.|“Usually” ile “always” arasında nasıl bir sıklık farkı var? Bir haftalık çizim takvimi hazırlayıp sana uyan ifadeyi seç.',
'We play board games together on Sundays.|Pazar gününü gösteren bir takvim yaprağına ailece yaptığınız bir etkinlik çiz. Eylemi değiştirip cümleyi tekrar oku.',
'Turn left at the library.|Kütüphaneyi bir kavşağa çiz. Yürüyen kişinin baktığı yönü bir okla gösterdikten sonra sola dön.',
'How much milk do we need?|Sütü bardakla ölçtüğünü düşün. Sütün miktarını sormakla bardakların sayısını sormak için aynı soru kalıbını kullanır mısın?',
'A whale is larger than a dolphin.|İki hayvanın resmini yan yana koy. “Than” sözcüğünün iki tarafındaki canlıları değiştirince karşılaştırma hâlâ doğru mu?',
'We are going to travel by train.|Yolculuğun aracını değiştir ama plan bildiren bölümü koru. Sonra bir arkadaşın gideceğin yeri sorsun.'
],
6:[
'We must listen when others speak.|Sınıf toplantısında herkes aynı anda konuşuyor. Bu duruma uygun bir kural öner. “Must” sözcüğünün kurala nasıl bir anlam kattığını açıkla.',
'Maths is our second lesson on Tuesday.|Salı gününün ikinci dersini programda bul. “Two lessons” ders sayısını, “second lesson” ise sırayı anlatır.',
'My friend is patient and has dark hair.|Bir arkadaşını tarif ederken gözle görebildiğin özellik ile davranışlarından anladığın özelliği ayır.',
'My aunt is a dentist. She lives upstairs.|Akrabalık, meslek ve evin konumu için üç kutu çiz. Her kutuya cümleden bir ipucu yerleştir.',
'Which bus goes to the theatre?|Tiyatroya ulaşmak için bir şehir haritasında durakları işaretle. Aracın adı ile gidilecek yeri karıştırmadan cevap ver.',
'What is a traditional dish in your country?|Bir misafire yerel bir yemek öner. Önce ülkeyi, sonra yemeği ve bir malzemeyi tanıt.',
'Please take your litter home.|Kamp alanından ayrılmadan önce yapılacak işleri listele. Bu uyarının hangi çevre sorununa karşı yazıldığını belirt.',
'Will people live on another planet?|Bir gelecek tahmini yap. Cevabının kesin bir bilgi mi yoksa bir olasılık mı olduğunu belirt.'
],
7:[
'He is tall and generous.|Boyunu bir fotoğraftan anlayabilirsin. Cömert olduğunu göstermek için nasıl bir davranış anlatman gerekir?',
'How often do you go swimming?|Haftalık takvimde yüzme günlerini işaretle. Sorunun saat mi, sıklık mı istediğine dikkat et.',
'She was born in 1990 and moved in 2005.|Olayları bir zaman çizgisine yerleştir. İki tarih arasındaki süreyi bulup hangi olayın önce gerçekleştiğini anlat.',
'Polar bears live in the Arctic.|Hayvanı ve yaşam alanını iki sütuna ayır. İklimle ilişkili bir fiziksel özelliğini İngilizce ekle.',
'I prefer documentaries to cartoons.|Tercih edilen programın “to” sözcüğünden önce geldiğini fark et. İki programın yerini değiştirince görüş de değişir.',
'Would you like to come to my party?|Daveti duyunca gün ve saat bilgisi iste. Ardından uygun bir kabul ya da ret cümlesi kur.',
'I think cities will be greener.|“I think” ifadesini işaretle. Gelecekle ilgili bu görüşe katılma nedenini bir örnekle açıkla.',
'I went to the post office to send a letter.|Gidilen binayı ve oraya gitme amacını bul. “Where” ve “Why” ile iki ayrı soru hazırla.',
'We should use less plastic.|Okul kantininde uygulanabilecek bir çözüm düşün. Önerinin hangi atık türünü azaltacağını anlat.',
'Mars is smaller than Earth.|Gezegenleri büyüklüklerine göre sırala. Karşılaştırmayı Dünya ile başlatarak anlamı korumaya çalış.'
],
8:[
'I would love to, but I have an exam.|Davet mesajında ilk sözler olumlu görünse de “but” sonrasını oku. Konuşan kişi buluşmaya gelecek mi, hangi gerekçeyi sunuyor?',
'I would rather read than watch TV.|İki etkinliği işaretle. “Rather” ve “than” arasında kalan bölüm konuşanın seçimini gösteriyor.',
'First slice the bananas, then add the milk.|Tarifin iki adımını kartlara yaz. Sıra bildiren sözcükleri kapatıp adımları bir arkadaşına dizdir.',
'Can I leave a message?|Aradığın kişi evde yok. Sen mi mesaj bırakıyorsun, telefonu açan kişi mi mesaj alıyor? “Leave” ve “take” ayrımını bu rollerle düşün.',
'Never share your password.|Uyarıdaki “never” sözcüğünü bul. Bir internet güvenliği afişi için aynı kalıpla başka bir uyarı oluştur.',
'I find rafting more exciting than hiking.|Hangi sporun daha heyecanlı bulunduğunu belirle. Konuşanın kişisel görüşünü gösteren ifadeyi işaretle.',
'How long did you stay in Antalya?|Bir gezi günlüğünden süreyi bul. Şehrin adı ya da otelin konumu bu sorunun cevabı olabilir mi?',
'It is my turn to do the dishes.|Ev işleri çizelgesinde görev sırasını değiştir. Yeni görevlinin kim olduğunu belirten cümleyi yaz.',
'Who invented the telephone?|Bir buluş kartı hazırla. Kişi, tarih ve icat bilgilerini ayırarak “Who” sorusuna uygun bilgiyi seç.',
'The earthquake damaged several buildings.|Olayın adıyla sonucunu iki sütuna yaz. İngilizce bir haber başlığında bu iki bilgiyi nasıl ayırt edersin?'
],
9:[
'Let me show you around our school.|Değişim öğrencisini karşılıyorsun. Bir yer adı söylemekle tur teklif etmek arasındaki farkı “Let me” üzerinden açıkla.',
'I review my notes before class.|Bir dersin öncesi ve sonrası için iki çalışma alışkanlığı yaz. “Before” ve “after” değiştiğinde zaman sırasını kontrol et.',
'She looks quiet, but she speaks up in debates.|İlk izlenimle gözlenen davranış arasındaki farkı bul. “But” sonrasındaki bilgi ilk yargıyı nasıl değiştiriyor?',
'My father works night shifts.|Aile takviminde çalışma saatlerini göster. Bir mesleği bilmekle o kişinin vardiyasını bilmenin farkını açıkla.',
'There is a park opposite our building.|Bir mahalle krokisinde parkı doğru yere çiz. “Opposite” yerine “next to” kullanırsan hangi konum değişir?',
'We buy fresh cheese at the village market.|Yerel bir pazar için kısa bir tanıtım hazırla. Ürünü tanımlayan sözcükle yer bildiren ifadeyi ayır.',
'Protecting habitats helps wildlife survive.|Neden ve sonucu oklarla bağla. Doğal yaşam alanı kaybolduğunda hangi hayvanların etkilenebileceğini örneklendir.',
'How will we follow the news in twenty years?|Bugünkü bir haber kaynağını gelecekteki hayalî karşılığıyla karşılaştır. Tahminini gerekçelendiren bir ayrıntı ekle.'
],
10:[
'Our robotics club meets twice a week.|Okul kulübü ilanında sıklık bildiren ifadeyi işaretle. Aday bir öğrenciye toplantı saatinin de belli olup olmadığını söyle.',
'I remember new words better when I record my voice.|Yöntemle sonucu ayır. Aynı kelimeleri ses kaydıyla ve kartlarla çalışmayı karşılaştıran bir öneri hazırla.',
'Taking short breaks helps me concentrate.|Bir öğrencinin çalışma günlüğünde eylem ve gözlenen sonuç için iki not tut. Cümlenin kişisel deneyim bildiren bölümünü göster.',
'We moved the desk closer to the window.|Bir oda planının önceki ve sonraki hâlini çiz. Karşılaştırma bildiren sözcüğün konum üzerindeki etkisini göster.',
'The last train leaves before the concert ends.|İki etkinliği bir zaman çizgisine yerleştir. Dinleyicinin neden yeni bir ulaşım planına ihtiyaç duyduğunu açıkla.',
'How do people celebrate the new year where you live?|Bir ziyaretçiye yaşadığın yerdeki kutlamayı anlat. Bütün bir ülke adına genelleme yapmadan kendi deneyiminden örnek ver.',
'If we repair old devices, we can reduce waste.|Koşul ve olası sonucu farklı renklerle işaretle. Aynı yapıyı kullanarak okulda uygulanabilecek başka bir öneri getir.',
'The probe will collect samples from the surface.|Bir uzay görevi planında aracı, yapacağı işi ve örneklerin alınacağı yeri ayrı başlıklarla göster.'
],
11:[
'What qualifications does this job require?|Bir iş ilanındaki zorunlu becerilerle tercih edilen deneyimleri ayır. Adayın hangi koşulu karşıladığını kanıtlayan bir satır yaz.',
'I used to struggle with chords, but now I play in a band.|Geçmişte yaşanan güçlüğü ve güncel beceriyi bul. Bu değişimi mümkün kılan bir alışkanlık öner.',
'When I felt lonely, my classmates invited me along.|Duyguyu ve arkadaşların verdiği karşılığı ayır. Benzer bir durumda söyleyebileceğin destekleyici bir cümle yaz.',
'Have you ever travelled alone?|Deneyim sorusuna kısa cevap ver. Ardından belirli bir seyahati anlatmaya geçtiğinde zaman yapısının nasıl değiştiğini göster.',
'We used to write letters every week.|Eski bir alışkanlığı bugünkü iletişim şekliyle karşılaştır. “Used to” ifadesinin geçmişe kattığı anlamı açıkla.',
'That sounds frustrating. Would you like to talk?|Konuşan kişinin karşısındakinin duygusunu nasıl fark ettiğini göster. Tavsiye vermeden önce dinlemeyi teklif eden bir cevap yaz.',
'Visitors can explore the ancient streets of Ephesus.|Bir rehber kartında konum, tarih ve ziyaretçi etkinliğini ayır. Örnekte hangisinin açıkça belirtildiğini bul.',
'She congratulated her opponent after the race.|Sonucu bilmeden sporcunun davranışı hakkında ne söyleyebilirsin? Fair play kavramını destekleyen eylemi işaretle.',
'I can always count on my closest friend.|Burada “count on” birine güvenmek anlamına geliyor. Sözcükleri tek tek çevirmek neden anlamı değiştiriyor?',
'Everyone is responsible for keeping shared spaces clean.|Ortak alan kullanan iki kişinin görevlerini yaz. Sorumluluğun tek kişiye ait olmadığını gösteren kelimeyi bul.'
],
12:[
'The lyrics are sad, yet the rhythm is lively.|Şarkı sözleriyle ritme yüklenen özellikleri ayır. “Yet” bağlacının hangi karşıtlığı kurduğunu açıkla.',
'I wish you had told me how you felt.|Konuşanın geçmişe ilişkin beklentisini belirle. Aynı duyguyu daha doğrudan bir ifadeyle yeniden anlat.',
'Every student deserves equal access to education.|Bir okul projesinde erişimi zorlaştıran bir engel seç. Eşitliği destekleyen somut bir düzenleme öner.',
'The new exhibition is due to open in May.|Duyuruda planlanan tarihi bul. Planlı bir açılışı belirsiz bir tahminden ayıran ifadeyi göster.',
'I nearly replied in anger, but I changed my mind.|İlk tepki ile gerçekleşen davranış aynı mı? “Nearly” sözcüğünü kaldırınca okurun çıkarımını karşılaştır.',
'Would you mind closing the window?|“Not at all” cevabının burada neden isteğin kabul edildiğini gösterebildiğini tartış. İsteği daha doğrudan bir kalıpla yeniden yaz.',
'According to the report, attendance rose last year.|Bilginin kaynağını gösteren ifadeyi bul. Artışın miktarını anlamak için hangi ek veriye ihtiyaç duyduğunu yaz.',
'The town could generate electricity from wind.|Önerilen enerji kaynağını belirle. “Could” yerine “does” kullanıldığında olasılığın nasıl bir iddiaya dönüştüğünü açıkla.',
'Automation saves time, although it may change some jobs.|Yarar ile olası etkiyi iki başlık altında topla. “May” sözcüğünün ikinci yargının kesinliğine etkisini açıkla.',
'Is it customary to bring a gift?|Başka bir kültürde davete giderken nasıl bilgi isteyebileceğini düşün. Bir geleneği zorunluluk gibi sunmadan cevap ver.'
],
'7c':[
'Could we organise a school exhibition?|Bir okul sergisi için izin isteyen ve öneri sunan iki kısa ifade yaz. Konuşanın rolünü belirt.',
'Who will edit our shared document?|Grup çalışmasında dosyayı düzenleyecek kişiyle sunumu yapacak kişiyi ayır. Soru hangi görevi soruyor?',
'I feel calmer after a walk.|Duygudaki değişimi gösteren sözcüğü bul. Yürüyüşten önceki ve sonraki durumu iki ayrı cümleyle anlat.',
'Could you turn the music down, please?|Evdeki bir ricayı daha doğrudan söyle. İki cümledeki nezaket farkını gösteren ifadeleri işaretle.',
'Our neighbours are planning a street festival.|Mahalle duyurusunda organizasyonu yapanlarla katılacakları ayır. Etkinlik için eksik olan iki bilgiyi sor.',
'How is this festival celebrated in your town?|Bir kutlamayı yerel etkinlikleriyle tanıt. Arkadaşının anlattığı gelenekle ortak bir özellik bul.',
'We collected bottles along the river.|Etkinliğin nerede gerçekleştiğini ve ne toplandığını bul. Bir sonraki temizlik günü için kısa bir çağrı yaz.',
'What might astronauts discover on Mars?|Bir olası keşif öner. “Might” kullanarak bunun kesinleşmiş bir bulgu olmadığını göster.'
]};
scenes['6c']=scenes[6];
const methods={
 enTr:'İngilizce ifadeyi okurken ilk aklına gelen Türkçe karşılığı bir kâğıda yaz. Seçenekleri açtığında yazdığın karşılık birebir görünmeyebilir. Aynı anlamı veren başka bir ifade olup olmadığını düşün. Özellikle birden fazla sözcükten oluşan kalıplarda ilk sözcüğün anlamıyla karar verirsen ifadenin geri kalanını kaçırabilirsin.',
 trEn:'Türkçe ipucuna bakarak İngilizce karşılığı sesli söyle. Ardından cevabı seçenekleri açmadan yazmayı dene. Doğru seçeneği görünce tanımak ile sözcüğü kendin hatırlamak farklı becerilerdir. İlkinde başarılı olup ikincisinde zorlandıysan kartın İngilizce yüzünü kapatarak bir kez daha dene.',
 picture:'Resmin tamamını incele. Birden fazla nesne görüyorsan hangisinin ön planda olduğuna, kişinin ne yaptığına ve mekânı tanıtan ayrıntılara bak. Her seçeneği resimde göstermeyi dene. Bir seçeneği elediğinde arkadaşına hangi ayrıntının eksik olduğunu söyle. Böylece tahminini görsel bir kanıta bağlayabilirsin.',
 matchText:'Eşleştirmeye en iyi bildiğin ikiliyle başla. Bir çizgi çektikten sonra iki tarafı da kapat ve kalanları yeniden oku. Son sırada boşta kalan seçeneği hemen kabul etme. Onun da anlamını kontrol et. Uyuşmuyorsa en başa dönüp hangi iki eşleştirmenin yer değiştirmiş olabileceğini araştır.',
 matchImage:'Önce resimlerin altına tek kelimelik birer ipucu yaz. İngilizce etiketleri daha sonra aç. Aynı renkte veya aynı ortamda bulunan nesneler seni yanıltabilir. İki resim arasında kararsız kaldığında her birinin ayırt edici özelliğini anlat. Etiketleri değiştirdiğinde bu açıklamanın hâlâ geçerli olup olmadığını kontrol et.',
 missing:'Boşluğu doldurmadan önce Türkçe anlamdan hareketle kelimeyi bütünüyle söyle. Ardından boşluktan önce ve sonra gelen harfleri birlikte oku. İngilizcede bir sesin yazılışı her zaman Türkçedeki gibi olmayabilir. Doğru sözcüğü bulduktan sonra üzerini kapatıp aynı sözcüğü bu kez eksiksiz yaz.',
 scramble:'Harfleri küçük kartlara yazıp soldan sağa sırala. Aynı harften iki tane varsa ikisini de kullanman gerekiyor. Bir seçenek kulağa tanıdık gelse bile son iki harfin yerini kontrol et. Dizilimi tamamlayınca kartları ters çevir ve kelimeyi hafızandan yazmayı dene.',
 sentence:'Cümlede önce işi yapan kişiyi, ardından eylemi bul. Zamanı gösteren bir kelime, olumsuzluk ya da soru ifadesi varsa altını çiz. İki çeviri birbirine benziyorsa bu ayrıntılardan hangisinin kaybolduğuna bak. Son adımda Türkçe seçeneği tek başına okuyup İngilizcedeki olayın aynısını anlatıp anlatmadığını kontrol et.',
 blank:'Önce boşluğu atlayarak cümleyi sonuna kadar oku. Eksik bölümde bir eylem, nesne veya özellik bekleyip beklemediğini düşün. Türkçe ipucunu ikinci okumada kullan. Anlamca yakın bir seçenek bulduğunda cümledeki yerine koy ve sağındaki sözcükle birlikte yeniden seslendir. Son kararı bütün cümleyi okuyarak ver.',
 mixed:'Çalışmaya başlarken sayfayı küçük bölümlere ayır. İlk turda yalnızca emin olduğun soruları işaretle. İkinci turda resim, anlam ve yazım ipuçlarını karşılaştır. Aynı sözcüğü farklı bir soru biçiminde görünce önceki cevabına bakmadan çöz. Böylece hangi biçimde daha çok desteğe ihtiyaç duyduğunu fark edebilirsin.'
};
let min=Infinity;
function lessonText(group,id,qs,e){
 const a=group[0],b=group.at(-1),q=qs[1]||qs[0],r=qs[2]||q;
 const [line,task]=scenes[a.book][a.unit-1].split('|');
 const [other,another]=scenes[b.book][b.unit-1].split('|');
 const [x,y]=a.words,[z,w]=b.words.slice(2);
 const pair=v=>'“'+v[0]+'” ('+v[1]+')';
 const intro=group.length>1?
 'İlk durak '+a.title+', son durak ise '+b.title+'. İki başlığı bir sayfanın karşılıklı köşelerine yaz. '+pair(x)+' ve '+pair(z)+' ifadelerini uygun başlığın yanına yerleştir. Şimdi “'+other+'” örneğine geç. '+another:
 'Bu kısa konuşmayı '+a.title+' başlığıyla ilişkilendiren ayrıntıyı bul. Bir kâğıdı ikiye katla. Sol tarafa '+pair(x)+', sağ tarafa '+pair(y)+' yaz. Her ifadeyi hatırlatacak küçük bir çizim yap veya bir ipucu ekle. Kâğıdı kapatıp iki ifadeden birini arkadaşına tarif et. Hangi ipucu doğru cevabı daha çabuk bulmasını sağladı?';
 const drill={
  enTr:'İkinci örnekteki “'+q.en+'” ifadesinin karşılığı “'+q.tr+'”. Bunu “'+r.tr+'” ile karıştırdığında “'+r.en+'” ifadesini de yanına yazıp iki çifti karşılaştır.',
  trEn:'“'+q.tr+'” ipucunu görünce “'+q.en+'” cevabını arıyorsun. “'+r.en+'” ise “'+r.tr+'” anlamına geliyor. İki ifadeyi karışık sırayla söyleyip birbirinize sorun.',
  picture:'İkinci örnekte “'+q.en+'” cevabına götüren ayrıntıyı parmağınla göster. Ardından “'+r.en+'” için bir resim çizecek olsan ilk hangi ayrıntıyı eklersin?',
  matchText:'İkinci örnekte “'+q.en+'” ile “'+q.tr+'” bir çift oluşturuyor. “'+r.en+'” için de “'+r.tr+'” kartını hazırla. Türkçe kartları ters çevirip yerlerini hatırla.',
  matchImage:'“'+q.en+'” ve “'+r.en+'” etiketlerini ayrı kâğıtlara yaz. İkinci ve üçüncü görseli sırayla kapatarak hangi etiketin hangi resme ait olduğunu hatırla.',
  missing:'İkinci örnekte “'+q.prompt+'” boşluğuna “'+q.answer+'” yazınca “'+q.en+'” elde edersin. Eksik harfi renkli kalemle belirginleştir. Sonra aynı yöntemi “'+r.prompt+'” için uygula.',
  scramble:'İkinci örnekte “'+q.prompt+'” harfleri “'+q.en+'” sözcüğünü oluşturuyor. İlk ve son harfleri sabitleyip ortadaki harfleri tekrar karıştır. Bu kez daha hızlı çözebiliyor musun?',
  sentence:'İkinci örneği karşılaştır. “'+q.en+'” ifadesini “'+q.tr+'” şeklinde çevirebilirsin. Türkçede yeri değişen bir sözcük veya bir ekle anlatılan bir anlam bulabilir misin?',
  blank:'İkinci örnekte “'+q.prompt+'” boşluğunun cevabı “'+q.answer+'”. Tam hâli “'+q.en+'” olan bu cümlede başka bir kelimeyi gizleyerek arkadaşına yeni bir soru hazırla.',
  mixed:'İkinci örneğin hedefi “'+q.en+'” ('+q.tr+'). Şimdi “'+r.tr+'” anlamını oku. İngilizcesini söyleyebildin mi? Yanıtını “'+r.en+'” ile karşılaştır.'
 }[id];
 const age=a.grade<=4?'Çalışmayı bir yetişkinle sesli olarak yapabilirsin. Yetişkin ilk turda kelimeyi söylesin, sen doğru kartı göster. Sonra rolleri değiştirin. Okumakta zorlandığın kelimeleri önce dinle, sonra parmağınla harfleri takip ederek tekrar et. Her doğru cevaptan sonra yeni bir kart ekleyin.':a.grade<=8?'Sınıfta ikili çalışırken biriniz soruyu okusun, diğeriniz cevabını açıklasın. Dinleyen kişi bir ipucu daha istesin. Sonra görevleri değiştirin. İkiniz de aynı seçeneği işaretlediyseniz hangi yoldan sonuca ulaştığınızı karşılaştırın. Bazen biriniz resimden, diğeriniz cümlenin anlamından yararlanmış olabilir.':'Bir sınıf arkadaşınla iki farklı yanıt hazırlayın. İlk yanıtta öğrendiğiniz ifadeyi olduğu gibi kullanın. İkinci yanıtta aynı düşünceyi başka sözcüklerle anlatın. Arkadaşınızın yazdığı metni okurken anlamın değiştiği noktayı işaretleyin. Bu değişikliğin bağlamdan mı yoksa kelime seçiminden mi kaynaklandığını tartışın.';
 const finish='Son kontrolde '+pair(w)+' ifadesini bir hatırlatma kartına aktar. Kartın diğer yüzüne İngilizce karşılığını doğrudan vermeyen bir ipucu yaz. Ertesi gün yalnızca ipucunu okuyarak cevabı bulmayı dene. İndireceğin 50 soruluk karma çalışmayı beş kısa turda çözebilirsin. Her on sorudan sonra kararsız kaldığın numaraları not et. Cevap anahtarını açmadan önce bu sorulara bir kez daha dön.';
 const retry=a.grade>8?'Bir sözlük maddesi hazırladığını düşün. Başlığa “'+(b.words[4]||z)[0]+'” yaz. Karşısına “'+(b.words[4]||z)[1]+'” anlamını ekle. Ardından bu ifadeyi içeren kısa bir örnek oluştur. Örneği arkadaşına verirken başlığı kapat. Arkadaşın eksik ifadeyi bağlamdan bulabiliyorsa hangi ayrıntının ona yardımcı olduğunu sor.':'Kısa bir kontrol için “'+(b.words[4]||z)[0]+'” ifadesini defterine yaz. Anlamını hatırlıyorsan yanına bir işaret koy. Hatırlayamıyorsan önce hangi durumda duyabileceğini düşün. Sonra cevabını “'+(b.words[4]||z)[1]+'” ile karşılaştır. Kartı yarın tekrar gördüğünde sana yardımcı olacak küçük bir ipucu bırak.';
 const parts=[task,intro,methods[id],drill,age,retry,finish];
 const count=parts.filter((_,i)=>i!==3).join(' ').match(/[\p{L}]+(?:['’][\p{L}]+)*/gu).length;
 min=Math.min(count,min);if(count<200)throw Error([count,a.book,a.unit,id]);
 return ['<article class="guide"><h2>'+e(a.title)+' · '+(group.length>1?'Temalar arasında bağlantı kur':'Günlük hayatta nasıl kullanılır?')+'</h2><blockquote lang="en">'+e(line)+'</blockquote>',...parts.map((p,i)=>(i===2?'<h3>Çözüm yolu</h3>':i===3?'<details><summary>İkinci örneğin çözümünü incele</summary>':i===4?'<h3>Sınıfta uygulama ve evde tekrar</h3>':'')+'<p>'+e(p)+'</p>'+(i===3?'</details>':'')),'</article>'].join('');
}
module.exports={lessonText,minimum:()=>min};
