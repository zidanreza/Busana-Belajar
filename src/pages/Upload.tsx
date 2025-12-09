import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload as UploadIcon, FileText, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";

interface Report {
  id: string;
  name: string;
  class: string;
  fileName: string;
  fileData: string;
  uploadDate: string;
}

const Upload = () => {
  const [name, setName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    
    if (selectedFile) {
      if (selectedFile.type !== "application/pdf") {
        toast({
          variant: "destructive",
          title: "Format file tidak didukung",
          description: "Silakan upload file dalam format PDF.",
        });
        e.target.value = "";
        return;
      }
      
      setFile(selectedFile);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!name.trim() || !studentClass.trim() || !file) {
      toast({
        variant: "destructive",
        title: "Kolom wajib diisi",
        description: "Pastikan semua kolom telah diisi sebelum mengunggah.",
      });
      return;
    }

    setIsUploading(true);

    try {
      // Read file as base64
      const reader = new FileReader();
      reader.onload = () => {
        const fileData = reader.result as string;
        
        // Get existing reports from localStorage
        const existingReports = JSON.parse(localStorage.getItem("reports") || "[]");
        
        // Create new report
        const newReport: Report = {
          id: Date.now().toString(),
          name: name.trim(),
          class: studentClass.trim(),
          fileName: file.name,
          fileData,
          uploadDate: new Date().toISOString(),
        };
        
        // Save to localStorage
        localStorage.setItem("reports", JSON.stringify([...existingReports, newReport]));
        
        toast({
          title: "Laporan berhasil diunggah!",
          description: "Laporan Anda telah tersimpan dan dapat dilihat di halaman Kumpulan Laporan.",
        });
        
        // Reset form
        setName("");
        setStudentClass("");
        setFile(null);
        (document.getElementById("file-input") as HTMLInputElement).value = "";
        
        setIsUploading(false);
        
        // Navigate to reports page after 1.5 seconds
        setTimeout(() => {
          navigate("/laporan");
        }, 1500);
      };
      
      reader.onerror = () => {
        toast({
          variant: "destructive",
          title: "Gagal membaca file",
          description: "Terjadi kesalahan saat membaca file. Silakan coba lagi.",
        });
        setIsUploading(false);
      };
      
      reader.readAsDataURL(file);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Gagal mengunggah",
        description: "Terjadi kesalahan. Silakan coba lagi.",
      });
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container py-12">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8">
            <h1 className="mb-2 text-4xl font-bold">Upload Laporan</h1>
            <p className="text-lg text-muted-foreground">
              Unggah hasil laporan praktik Anda dalam format PDF
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Form Upload Laporan
                </div>

                  <Button
                    asChild
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <a href="/Template_Laporan.pdf" download>
                      Download Template Laporan
                    </a>
                  </Button>

              </CardTitle>
              <CardDescription>
                Isi data diri dan upload file laporan Anda
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Lengkap *</Label>
                  <Input
                    id="name"
                    placeholder="Masukkan nama lengkap Anda"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isUploading}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="class">Kelas *</Label>
                  <Input
                    id="class"
                    placeholder="Contoh: XII DPIB 1"
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    disabled={isUploading}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="file-input">Upload File (PDF) *</Label>
                  <div className="flex flex-col gap-2">
                    <Input
                      id="file-input"
                      type="file"
                      accept=".pdf"
                      onChange={handleFileChange}
                      disabled={isUploading}
                      className="cursor-pointer"
                    />
                    {file && (
                      <div className="flex items-center gap-2 rounded-lg bg-secondary/50 p-3 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span className="font-medium">{file.name}</span>
                      </div>
                    )}
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={isUploading}
                >
                  {isUploading ? (
                    "Mengunggah..."
                  ) : (
                    <>
                      <UploadIcon className="mr-2 h-4 w-4" />
                      Upload Laporan
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Upload;
