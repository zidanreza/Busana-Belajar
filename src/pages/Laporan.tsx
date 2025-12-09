import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Calendar, User, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Navbar from "@/components/Navbar";

interface Report {
  id: string;
  name: string;
  class: string;
  fileName: string;
  fileData: string;
  uploadDate: string;
}

const Laporan = () => {
  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {
    // Load reports from localStorage
    const savedReports = localStorage.getItem("reports");
    if (savedReports) {
      setReports(JSON.parse(savedReports));
    }
  }, []);

  const handleDownload = (report: Report) => {
    try {
      const link = document.createElement("a");
      link.href = report.fileData;
      link.download = report.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Error downloading file:", error);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container py-12">
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold">Kumpulan Laporan</h1>
          <p className="text-lg text-muted-foreground">
            Portofolio digital hasil praktik dari seluruh siswa
          </p>
        </div>

        {reports.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="mb-4 h-16 w-16 text-muted-foreground" />
              <h3 className="mb-2 text-xl font-semibold">Belum Ada Laporan</h3>
              <p className="mb-4 text-center text-muted-foreground">
                Belum ada laporan yang diunggah. Mulai upload laporan praktik Anda sekarang!
              </p>
              <Button asChild>
                <a href="/upload">Upload Laporan</a>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reports.map((report) => (
              <Card key={report.id} className="group transition-all duration-300 hover:shadow-[var(--shadow-hover)]">
                <CardHeader>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="line-clamp-1">{report.fileName}</CardTitle>
                  <CardDescription className="space-y-1">
                    <div className="flex items-center gap-2 text-sm">
                      <User className="h-3 w-3" />
                      <span>{report.name}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-medium">Kelas:</span>
                      <span>{report.class}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-3 w-3" />
                      <span>{formatDate(report.uploadDate)}</span>
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {/* PDF Preview */}
                    <div className="aspect-[3/4] w-full overflow-hidden rounded-lg bg-muted">
                      <iframe
                        src={report.fileData}
                        className="h-full w-full"
                        title={`Preview ${report.fileName}`}
                        onError={() => {
                          console.error("Failed to load PDF preview");
                        }}
                      />
                    </div>
                    
                    {/* Download Button */}
                    <Button
                      onClick={() => handleDownload(report)}
                      variant="outline"
                      className="w-full"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download PDF
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {reports.length > 0 && (
          <Alert className="mt-8">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Jika file tidak dapat dibuka, pastikan browser Anda mendukung preview PDF atau coba download file tersebut.
            </AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
};

export default Laporan;
