import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/hooks/use-toast";

const Settings = () => {
  const [companyName, setCompanyName] = useState("MedPlus Pharmacy Pvt. Ltd.");
  const [shelfLife, setShelfLife] = useState("90");
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);
  const [dailyReport, setDailyReport] = useState(true);

  const handleSave = () => {
    toast({ title: "Settings saved", description: "Your preferences have been updated." });
  };

  return (
    <div className="animate-fade-in space-y-8 max-w-2xl">
      <div>
        <h1 className="page-header">Settings</h1>
        <p className="page-subheader">Configure your business preferences</p>
      </div>

      <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
        <div className="card-section-header">
          <h2 className="card-section-title">Business Configuration</h2>
        </div>
        <div className="p-6 space-y-5">
          <div className="space-y-2">
            <Label htmlFor="company" className="text-sm font-medium">Company Name</Label>
            <Input id="company" value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="rounded-lg" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="shelf" className="text-sm font-medium">Default Shelf Life (days)</Label>
            <Input id="shelf" type="number" value={shelfLife} onChange={(e) => setShelfLife(e.target.value)} className="rounded-lg" />
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
        <div className="card-section-header">
          <h2 className="card-section-title">Notifications</h2>
        </div>
        <div className="p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-card-foreground">Email Notifications</p>
              <p className="text-xs text-muted-foreground mt-0.5">Get alerts for high-risk items via email</p>
            </div>
            <Switch checked={emailNotif} onCheckedChange={setEmailNotif} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-card-foreground">SMS Alerts</p>
              <p className="text-xs text-muted-foreground mt-0.5">Receive urgent alerts via SMS</p>
            </div>
            <Switch checked={smsNotif} onCheckedChange={setSmsNotif} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-card-foreground">Daily Report</p>
              <p className="text-xs text-muted-foreground mt-0.5">Receive daily summary at 8:00 AM IST</p>
            </div>
            <Switch checked={dailyReport} onCheckedChange={setDailyReport} />
          </div>
        </div>
        <div className="px-6 pb-6">
          <Button onClick={handleSave} className="rounded-lg">Save Changes</Button>
        </div>
      </div>

      <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
        <div className="card-section-header">
          <h2 className="card-section-title">Upload Inventory Data</h2>
        </div>
        <div className="p-6">
          <p className="text-sm text-muted-foreground mb-4">Upload a CSV or Excel file to populate inventory data across your stores.</p>
          <label className="flex flex-col items-center justify-center border-2 border-dashed rounded-xl py-10 px-4 cursor-pointer hover:border-primary/40 hover:bg-muted/30 transition-all duration-200">
            <p className="text-sm font-semibold text-card-foreground mb-1">Click to upload or drag and drop</p>
            <p className="text-xs text-muted-foreground">CSV, XLS, XLSX (Max 10MB)</p>
            <input
              type="file"
              className="hidden"
              accept=".csv,.xls,.xlsx"
              onChange={() => {
                toast({
                  title: "File uploaded successfully",
                  description: "Inventory data has been populated with 847 items across 6 stores.",
                });
              }}
            />
          </label>
        </div>
      </div>
    </div>
  );
};

export default Settings;
