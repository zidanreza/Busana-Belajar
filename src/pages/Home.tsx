import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Upload, FileText, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[image:var(--gradient-hero)] opacity-10" />
        <div className="container relative py-20 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Platform Pembelajaran{" "}
              <span className="bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">
                Desain & Produksi Busana
              </span>
            </h1>
            <p className="mb-8 text-lg text-muted-foreground sm:text-xl">
              Belajar praktik pembuatan busana kerja secara mandiri dengan video tutorial step-by-step
              dan materi pendukung yang lengkap.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" asChild className="group">
                <Link to="/materi">
                  Mulai Belajar
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/laporan">Lihat Portofolio</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-20">
        <h2 className="mb-12 text-center text-3xl font-bold">Fitur Platform</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="transition-all duration-300 hover:shadow-[var(--shadow-hover)]">
            <CardContent className="p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Materi Lengkap</h3>
              <p className="text-muted-foreground">
                Akses video tutorial step-by-step untuk setiap tahapan pembuatan busana, dari pola hingga hasil akhir.
              </p>
            </CardContent>
          </Card>

          <Card className="transition-all duration-300 hover:shadow-[var(--shadow-hover)]">
            <CardContent className="p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Upload className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Upload Laporan</h3>
              <p className="text-muted-foreground">
                Unggah hasil praktik Anda dalam bentuk PDF dan bagikan dengan seluruh siswa lainnya.
              </p>
            </CardContent>
          </Card>

          <Card className="transition-all duration-300 hover:shadow-[var(--shadow-hover)]">
            <CardContent className="p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Portofolio Digital</h3>
              <p className="text-muted-foreground">
                Lihat kumpulan laporan dari semua siswa sebagai referensi dan inspirasi.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container pb-20">
        <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-primary/5 to-emerald-500/5">
          <CardContent className="p-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Siap Mulai Belajar?</h2>
            <p className="mb-6 text-lg text-muted-foreground">
              Akses materi pembelajaran dan mulai praktik pembuatan busana kerja sekarang juga!
            </p>
            <Button size="lg" asChild>
              <Link to="/materi">Mulai Sekarang</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default Home;
