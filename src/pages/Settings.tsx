import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Label } from '../components/ui/label';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { Switch } from '../components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from 'sonner@2.0.3';
import { Save, Copy, Eye, EyeOff } from 'lucide-react';

export function Settings() {
  const [showApiKey, setShowApiKey] = useState(false);

  const handleSave = (section: string) => {
    toast.success(`${section} settings saved successfully`);
  };

  const handleCopyApiKey = () => {
    toast.success('API key copied to clipboard');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 dark:text-gray-100 text-3xl mb-2">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400">Configure your admin panel preferences</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="api">API Keys</TabsTrigger>
            <TabsTrigger value="email">Email Templates</TabsTrigger>
            <TabsTrigger value="payment">Payment</TabsTrigger>
          </TabsList>

          <TabsContent value="general">
            <Card>
              <CardHeader>
                <CardTitle>General Preferences</CardTitle>
                <CardDescription>Manage your general application settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="siteName">Site Name</Label>
                    <Input id="siteName" defaultValue="My eCommerce Store" />
                  </div>

                  <div>
                    <Label htmlFor="siteUrl">Site URL</Label>
                    <Input id="siteUrl" defaultValue="https://example.com" />
                  </div>

                  <div>
                    <Label htmlFor="adminEmail">Admin Email</Label>
                    <Input id="adminEmail" type="email" defaultValue="admin@example.com" />
                  </div>

                  <div>
                    <Label htmlFor="timezone">Timezone</Label>
                    <Select defaultValue="utc">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="utc">UTC</SelectItem>
                        <SelectItem value="est">EST</SelectItem>
                        <SelectItem value="pst">PST</SelectItem>
                        <SelectItem value="cst">CST</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Maintenance Mode</Label>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Enable maintenance mode for the store
                      </p>
                    </div>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Email Notifications</Label>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Receive email notifications for orders
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>

                <Button onClick={() => handleSave('General')}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="api">
            <Card>
              <CardHeader>
                <CardTitle>API Keys</CardTitle>
                <CardDescription>Manage your API keys and integrations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label>Public API Key</Label>
                    <div className="flex gap-2 mt-2">
                      <Input
                        type={showApiKey ? 'text' : 'password'}
                        value="pk_live_51H7xKJF2eZvKYlo2C8CcH9qN"
                        readOnly
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setShowApiKey(!showApiKey)}
                      >
                        {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                      <Button variant="outline" size="icon" onClick={handleCopyApiKey}>
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Label>Secret API Key</Label>
                    <div className="flex gap-2 mt-2">
                      <Input type="password" value="sk_live_51H7xKJF2eZvKYlo2C8CcH9qN" readOnly />
                      <Button variant="outline" size="icon" onClick={handleCopyApiKey}>
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Label>Webhook URL</Label>
                    <Input defaultValue="https://example.com/api/webhooks" />
                  </div>

                  <div>
                    <Label>Allowed Origins</Label>
                    <Textarea
                      placeholder="https://example.com&#10;https://app.example.com"
                      rows={3}
                    />
                  </div>
                </div>

                <Button onClick={() => handleSave('API')}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="email">
            <Card>
              <CardHeader>
                <CardTitle>Email Templates</CardTitle>
                <CardDescription>Customize email templates for notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label>Template Type</Label>
                    <Select defaultValue="order-confirmation">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="order-confirmation">Order Confirmation</SelectItem>
                        <SelectItem value="shipping-update">Shipping Update</SelectItem>
                        <SelectItem value="password-reset">Password Reset</SelectItem>
                        <SelectItem value="welcome">Welcome Email</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Subject Line</Label>
                    <Input defaultValue="Order Confirmation - Order #[[order_id]]" />
                  </div>

                  <div>
                    <Label>Email Body</Label>
                    <Textarea
                      defaultValue="Hi [[customer_name]],\n\nThank you for your order! Your order #[[order_id]] has been confirmed and will be shipped soon.\n\nOrder Details:\n[[order_items]]\n\nTotal: $[[order_total]]\n\nTrack your order: [[tracking_link]]\n\nBest regards,\nThe Team"
                      rows={12}
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button onClick={() => handleSave('Email Template')}>
                    <Save className="w-4 h-4 mr-2" />
                    Save Template
                  </Button>
                  <Button variant="outline">Send Test Email</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payment">
            <Card>
              <CardHeader>
                <CardTitle>Payment Configuration</CardTitle>
                <CardDescription>Configure payment gateways and methods</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-xl">
                    <div>
                      <Label>Stripe</Label>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Accept credit cards via Stripe
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-xl">
                    <div>
                      <Label>PayPal</Label>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Accept PayPal payments
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-xl">
                    <div>
                      <Label>Cash on Delivery</Label>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Allow cash payments on delivery
                      </p>
                    </div>
                    <Switch />
                  </div>

                  <div>
                    <Label>Stripe Publishable Key</Label>
                    <Input defaultValue="pk_test_..." />
                  </div>

                  <div>
                    <Label>Stripe Secret Key</Label>
                    <Input type="password" defaultValue="sk_test_..." />
                  </div>

                  <div>
                    <Label>Currency</Label>
                    <Select defaultValue="usd">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="usd">USD - US Dollar</SelectItem>
                        <SelectItem value="eur">EUR - Euro</SelectItem>
                        <SelectItem value="gbp">GBP - British Pound</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button onClick={() => handleSave('Payment')}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
