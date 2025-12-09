import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Navbar from "@/components/Navbar";

interface Material {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  theory: string;
}

const materials: Material[] = [
  {
    id: "1",
    title: "Desain Produksi 1 & 2 Ibis Paint X",
    description: "Pada tahap awal ini, anda akan belajar mengenai dasar-dasar pembuatan karya digital dengan Ibis Paint X. Yang bergokus pada fondasi teknis, Seperti: membuat canvas, mengenali tools, mengatur layer, serta mempelajari cara kerja brush dan stabilizer.",
    videoUrl: "https://www.youtube.com/embed/vXOySBz9c88",
    theory: "Tahap Desain Produksi 1 dan 2 pada Ibis Paint X berfokus pada penguasaan proses produksi ilustrasi dari dasar hingga penyelesaian. Mulai dari membuat canvas, memahami fungsi alat, mengatur layer, dan membangun sketsa yang benar sebagai konstruksi awal; lalu dilanjutkan dengan inking yang rapi, pemberian warna dasar yang konsisten, teknik shading–lighting yang mengikuti arah cahaya, penambahan detail, hingga finalisasi serta export. Intinya, Despro 1 membangun kendali teknis, sedangkan Despro 2 menuntut eksekusi visual yang matang untuk menghasilkan karya digital yang bersih, konsisten, dan siap dipublikasikan."
  },
  {
    id: "2",
    title: "Persiapan Pembuatan Blazer",
    description: "Pelajari tahapan awal pembuatan blazer mulai dari membuat worksheet, mengukur tubuh, membuat pola, memotong bahan, hingga menghitung biaya produksi.",
    videoUrl: "https://www.youtube.com/embed/5wME-SnvKSs",
    theory: "Tahap persiapan adalah fondasi penting sebelum memulai proses menjahit blazer. Pada tahap ini, Anda akan mempelajari cara membuat worksheet sebagai panduan kerja, teknik mengukur tubuh dengan akurat untuk mendapatkan ukuran yang presisi, membuat pola blazer sesuai ukuran tubuh, memotong bahan dengan benar, serta menghitung biaya produksi untuk menentukan harga jual produk. Persiapan yang matang akan memastikan proses menjahit berjalan lancar dan menghasilkan blazer dengan kualitas terbaik."
  },
    {
    id: "3",
    title: "Membuat Hiasan Top Stiching (Opsional)",
    description: "Pelajari teknik membuat jahitan hias permukaan (top stitching) untuk memberikan detail dekoratif pada blazer.",
    videoUrl: "https://www.youtube.com/embed/PVzaOxVI0Z4",
    theory: "Top stitching adalah jahitan hias yang terlihat di permukaan luar blazer, biasanya dibuat dengan benang kontras atau senada untuk memberikan aksen dekoratif. Teknik ini sering diterapkan pada bagian kerah, saku, tepi depan, dan kelim blazer. Top stitching tidak hanya berfungsi sebagai hiasan, tetapi juga membantu menjaga bentuk dan memperkuat jahitan. Untuk hasil terbaik, gunakan jarum khusus top stitch dan atur jarak jahitan yang konsisten sekitar 0,5-1 cm dari tepi. Langkah ini bersifat opsional dan dapat disesuaikan dengan desain blazer yang diinginkan."
  },
  {
    id: "4",
    title: "Membuat Lubang Kancing paspoal",
    description: "Kuasai teknik membuat lubang kancing paspoal yang rapi dan presisi sebagai ciri khas blazer semi tailoring.",
    videoUrl: "https://www.youtube.com/embed/JAtuyMwyKfs",
    theory: "Lubang kancing paspoal (welt buttonhole) adalah jenis lubang kancing yang memiliki dua bibir kain yang menutupi lubang, memberikan tampilan yang rapi dan elegan. Teknik ini merupakan ciri khas busana tailoring berkualitas tinggi. Proses pembuatannya meliputi: menandai posisi lubang kancing, memotong kain paspoal, menjahit kedua bibir paspoal pada posisi yang tepat, memotong lubang di bagian tengah, dan menyelesaikan bagian belakang dengan jahitan tangan. Ketelitian dalam mengukur dan menjahit sangat penting untuk menghasilkan lubang kancing yang simetris dan presisi."
  },
  {
    id: "5",
    title: "Menjahit Garis Princess (Bahan Utama dan Furing)",
    description: "Pelajari cara menjahit garis princess pada bahan utama dan furing untuk membentuk siluet blazer yang pas di badan.",
    videoUrl: "https://www.youtube.com/embed/cfTKswU9USk",
    theory: "Garis princess adalah garis lengkung vertikal yang membentang dari bahu atau ketiak hingga ke bawah, berfungsi untuk membentuk lekuk tubuh tanpa menggunakan kupnat. Pada blazer, garis princess memberikan siluet yang feminin dan pas di badan. Proses menjahitnya dimulai dengan menyatukan potongan panel depan/belakang mengikuti garis lengkung, kemudian merapikan kampuh dengan cara digunting bertakik agar tidak tertarik saat dibalik. Jahitan ini harus dilakukan pada bahan utama dan furing secara terpisah dengan teknik yang sama untuk memastikan keduanya memiliki bentuk yang identik."
  },
    {
    id: "6",
    title: "Menjahit saku paspoal dengan tutup saku",
    description: "Praktikkan teknik membuat saku paspoal lengkap dengan tutup saku yang memberikan tampilan elegan pada blazer.",
    videoUrl: "https://www.youtube.com/embed/mx0tV_0OBvE",
    theory: "Saku paspoal dengan tutup (flap pocket) adalah jenis saku yang memiliki dua bibir kain dan dilengkapi dengan tutup saku di bagian atas. Saku ini memberikan tampilan formal dan profesional pada blazer. Langkah pembuatannya meliputi: menandai posisi saku, menyiapkan potongan paspoal dan tutup saku, menjahit bibir paspoal atas dan bawah, memotong lubang saku dengan bentuk Y di kedua ujung, membalik paspoal ke bagian dalam, memasang kantong saku, dan terakhir memasang tutup saku. Presisi dalam pengukuran dan pemotongan sangat menentukan hasil akhir saku yang rapi."
  },
    {
    id: "7",
    title: "Menjahit Lapisan Muka dan Lubang Kancing bagian dalam",
    description: "Pelajari cara memasang lapisan muka (facing) dan membuat lubang kancing bagian dalam untuk hasil jahitan yang bersih.",
    videoUrl: "https://www.youtube.com/embed/1mxE1bOJ99c",
    theory: "Lapisan muka (facing) adalah potongan kain yang melapisi bagian depan blazer dari tepi depan hingga ke kerah. Fungsinya adalah memberikan struktur, menyembunyikan kampuh, dan menghasilkan tampilan yang bersih di bagian dalam. Proses pengerjaannya meliputi: menyatukan lapisan muka dengan interfacing, menjahit lapisan muka pada badan blazer di bagian tepi depan dan leher, membalik dan merapikan sudut-sudut, serta membuat lubang kancing di bagian dalam yang sejajar dengan lubang kancing paspoal di luar. Lubang kancing dalam biasanya dibuat dengan teknik lubang kancing mesin untuk memperkuat bukaan."
  },
  {
    id: "8",
    title: "Menjahit Belahan Mittered Corner",
    description: "Kuasai teknik menjahit sudut miter pada belahan blazer untuk menghasilkan sudut yang tajam dan rapi.",
    videoUrl: "https://www.youtube.com/embed/6hjjv2a9OoI",
    theory: "Mitered corner adalah teknik melipat dan menjahit sudut kain dengan sudut 45 derajat untuk menghasilkan sudut yang tajam, rapi, dan tidak tebal. Teknik ini diterapkan pada pertemuan antara kelim bawah blazer dengan lapisan muka di bagian depan. Langkah pembuatannya: tandai titik pertemuan kelim dan lapisan, lipat sudut kain secara diagonal, jahit garis diagonal tersebut, potong kelebihan kain, balik ke bagian dalam, dan rapikan sudut dengan alat bantu. Hasil mitered corner yang baik akan terlihat seperti bingkai foto dengan sudut yang presisi 90 derajat."
  },
    {
    id: "9",
    title: "Menjahit Sisi badan dan Penyelesaian Kelim Tutup",
    description: "Pelajari cara menyambung sisi badan pada bahan utama dan furing agar blazer memiliki bentuk yang proporsional.",
    videoUrl: "https://www.youtube.com/embed/y1bjLUkNcNw",
    theory: "Menjahit sisi badan adalah proses menyatukan panel depan dan belakang blazer di bagian samping. Langkah ini dilakukan setelah garis princess selesai dijahit. Pada bahan utama, jahit dari ketiak ke bawah dengan memperhatikan kecocokan titik-titik penting seperti garis pinggang dan pinggul. Lakukan hal yang sama pada furing dengan menyisakan bukaan sekitar 15-20 cm di salah satu sisi untuk proses pembalikan nantinya. Pastikan kampuh bahan utama dan furing diarahkan ke arah yang berlawanan untuk mengurangi ketebalan saat keduanya disatukan."
  },
  {
    id: "10",
    title: "Menjahit Bahu (Bahan Utama dan Furing)",
    description: "Pelajari cara menjahit bagian bahu pada bahan utama dan furing untuk membentuk struktur blazer yang kokoh.",
    videoUrl: "<https://www.youtube.com/embed/8PdAv8OfU_8",
    theory: "Jahitan bahu menyatukan panel depan dan belakang blazer di bagian pundak. Pada tailoring, jahitan bahu sering kali memerlukan teknik easing (mengkerut sedikit) pada bagian belakang agar membentuk lekukan bahu yang natural. Proses pengerjaannya: satukan bahu depan dan belakang dengan bagian baik berhadapan, jahit dengan kampuh standar, kemudian press kampuh ke arah belakang atau buka tergantung desain. Lakukan hal yang sama pada furing. Jahitan bahu yang baik akan menghasilkan garis bahu yang lurus dan nyaman saat dikenakan."
  },
  {
    id: "11",
    title: "Menjahit kerah Top Stiching",
    description: "Kuasai teknik menjahit kerah blazer yang merupakan komponen penting penentu tampilan keseluruhan blazer.",
    videoUrl: "https://www.youtube.com/embed/sTCtQv65pso",
    theory: "Kerah blazer semi tailoring biasanya terdiri dari kerah berdiri (stand collar) dan kerah rebah (fall collar) yang menyatu dengan lapel. Proses pembuatannya meliputi: menyatukan potongan kerah atas dan bawah dengan interfacing di antaranya, menjahit bagian luar kerah, membalik dan merapikan sudut, kemudian menyetrika agar bentuknya presisi. Kerah yang baik memiliki roll line yang sempurna – yaitu garis lipatan natural di mana kerah mulai rebah. Pressing dengan bantuan tailor's ham sangat membantu membentuk lengkungan kerah yang sesuai dengan lekukan leher."
  },
  {
    id: "12",
    title: "Memasang Kerah pada Badan",
    description: "Pelajari cara memasang kerah pada badan blazer dengan teknik yang tepat agar kerah duduk sempurna.",
    videoUrl: "https://www.youtube.com/embed/TqpzWEh1KGY",
    theory: "Memasang kerah adalah tahap krusial yang menentukan tampilan keseluruhan blazer. Prosesnya dimulai dengan mencocokkan titik tengah belakang kerah dengan titik tengah belakang garis leher badan, kemudian menyematkan kerah sepanjang garis leher hingga ke ujung lapel. Jahit kerah bagian bawah pada badan terlebih dahulu, kemudian selesaikan dengan menjahit kerah bagian atas secara tersembunyi (fell stitch) untuk menutupi kampuh. Pastikan kerah duduk dengan sempurna tanpa tarikan atau kerutan, dan kedua sisi lapel memiliki panjang dan bentuk yang simetris."
  },
    {
    id: "13",
    title: "Memasang Padding pada Bahu",
    description: "Praktikkan teknik memasang bantalan bahu (shoulder pad) untuk memberikan struktur dan bentuk profesional pada blazer.",
    videoUrl: "https://www.youtube.com/embed/OfLrFnkf6KQ",
    theory: "Shoulder pad atau bantalan bahu berfungsi memberikan struktur dan bentuk pada bagian bahu blazer. Padding yang tepat akan membuat blazer terlihat lebih profesional dan membantu menjaga bentuk meskipun sering digunakan. Cara pemasangannya: posisikan padding dengan bagian tebal di ujung bahu dan bagian tipis ke arah leher, sesuaikan dengan jahitan bahu, kemudian jahit dengan tusuk jelujur tersembunyi pada kampuh bahu dan kampuh lengan. Padding harus terpasang dengan mantap namun tetap fleksibel mengikuti gerakan tubuh. Pilih ketebalan padding sesuai dengan desain dan preferensi pemakai."
  },
    {
    id: "14",
    title: "Menjahit Lengan Jas Tanpa Furing",
    description: "Pelajari cara menjahit dan memasang lengan blazer tanpa furing dengan hasil jahitan yang bersih dan nyaman.",
    videoUrl: "https://www.youtube.com/embed/D_Opa2TErrs",
    theory: "Lengan blazer tanpa furing memerlukan penyelesaian kampuh yang rapi karena bagian dalamnya akan terlihat. Prosesnya meliputi: menjahit kampuh lengan dengan teknik kampuh balik atau obras yang rapi, memasang lengan pada lubang lengan dengan teknik easing untuk mengakomodasi kelebihan kain di bagian kepala lengan (sleeve cap), dan menyelesaikan kelim lengan dengan teknik kelim tutup atau kelim obras. Saat memasang lengan, pastikan titik tengah kepala lengan sejajar dengan jahitan bahu, dan distribusikan easing secara merata untuk menghindari kerutan yang tidak diinginkan."
  },
  {
    id: "15",
    title: "Penyelesaian : Soom, pasang kancing & pressing akhir",
    description: "Selesaikan blazer dengan teknik som tersembunyi, pemasangan kancing, dan pressing akhir untuk hasil profesional.",
    videoUrl: "https://www.youtube.com/embed/RikFKuz2_co",
    theory: "Tahap penyelesaian adalah langkah terakhir yang menentukan kualitas akhir blazer. Som (slip stitch) digunakan untuk menjahit bagian-bagian yang perlu diselesaikan dengan tangan seperti menyatukan furing dengan bahan utama, menutup bukaan, dan merapikan detail-detail kecil. Pemasangan kancing harus dilakukan dengan posisi yang tepat sesuai lubang kancing, menggunakan benang kuat dan teknik jahit kancing yang benar dengan shank (kaki kancing) agar kancing tidak tertarik saat dikancingkan. Pressing akhir dilakukan dengan setrika uap pada seluruh bagian blazer untuk merapikan jahitan, membentuk lapel, dan memberikan tampilan finished yang profesional. Gunakan pressing cloth untuk melindungi kain dan pressing ham untuk bagian-bagian lengkung."
  },
    {
    id: "16",
    title: "Hasil Jadi Blazer",
    description: "Lihat hasil akhir blazer wanita semi tailoring yang telah selesai dibuat sebagai referensi standar kualitas.",
    videoUrl: "https://www.youtube.com/embed/raX_j6bbEZI",
    theory: "Setelah semua tahapan selesai, blazer wanita semi tailoring siap untuk dievaluasi dan digunakan. Periksa kembali seluruh bagian blazer: kerataan jahitan, kesimetrisan kerah dan lapel, fungsi lubang kancing dan kancing, kerapian kelim, serta kenyamanan saat dikenakan. Blazer yang baik harus memiliki siluet yang sesuai dengan desain, jahitan yang rapi dan kuat, serta detail-detail yang presisi. Dokumentasikan hasil jadi sebagai portofolio dan referensi untuk proyek selanjutnya. Simpan blazer dengan digantung pada hanger yang sesuai untuk menjaga bentuknya."
  }
];

const Materi = () => {
  const [videoErrors, setVideoErrors] = useState<Record<string, boolean>>({});

  const handleVideoError = (materialId: string) => {
    setVideoErrors(prev => ({ ...prev, [materialId]: true }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container py-12">
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold">Materi Pembelajaran</h1>
          <p className="text-lg text-muted-foreground">
            Video tutorial dan teori untuk setiap tahapan pembuatan busana kerja
          </p>
        </div>

        <div className="grid gap-6">
          {materials.map((material) => (
            <Card key={material.id} className="overflow-hidden">
              <CardHeader>
                <CardTitle>{material.title}</CardTitle>
                <CardDescription>{material.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="video" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="video">Video Tutorial</TabsTrigger>
                    <TabsTrigger value="theory">Teori</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="video" className="mt-4">
                    {videoErrors[material.id] ? (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                          Video tidak dapat dimuat. Periksa koneksi Anda atau coba lagi nanti.
                        </AlertDescription>
                      </Alert>
                    ) : (
                      <div className="aspect-video w-full overflow-hidden rounded-lg bg-muted">
                        {material.videoUrl.startsWith("http") ? (
                          <iframe
                            src={material.videoUrl}
                            title={material.title}
                            className="h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            onError={() => handleVideoError(material.id)}
                          />
                        ) : (
                          <video
                            src={material.videoUrl}
                            className="h-full w-full"
                            controls
                            onError={() => handleVideoError(material.id)}
                          />
                        )}
                      </div>
                    )}
                  </TabsContent>

                  
                  <TabsContent value="theory" className="mt-4">
                    <div className="rounded-lg bg-secondary/50 p-6">
                      <p className="leading-relaxed text-foreground">{material.theory}</p>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Materi;
