# LuckDraw

Çark ve çoklu çekiliş modları olan, tarayıcıda çalışan Türkçe çekiliş aracı. Katılımcıları satır satır veya virgülle ayırarak girin ya da 500 KB'a kadar düz metin dosyası yükleyin. Sayfa yenilendiğinde liste silinir.

- Çark en çok 40 adın etiketini gösterir. Daha kalabalık listelerde çark simgeseldir. Tüm katılımcılar seçime dahildir.
- Çoklu çekilişte her hak bir kez seçilebilir. Bir kişiye birden fazla hak vermek için seçeneği açtıktan sonra o ismi tekrarlayın.
- Tarayıcının kriptografik rastgele sayı üretecinden gelen değerler, eşit dağılımı koruyacak şekilde örneklenir.

## Geliştirme

Node.js 22.12+ ile `npm ci`, ardından `npm start` çalıştırın. `npm test` seçim ve liste testlerini çalıştırır. `npm run build` çıktıyı `build/` dizinine yazar. Statik yayında `/wheel` ve `/multi` adreslerini `index.html` dosyasına yönlendirin.
