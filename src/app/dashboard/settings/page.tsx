import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Save, Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-3xl font-bold text-foreground">Configurações</h1>
        <p className="text-muted-foreground">Gerencie as configurações da sua loja</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Informações da Loja */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Settings className="h-5 w-5" />
              <span>Informações da Loja</span>
            </CardTitle>
            <CardDescription>Configure as informações básicas da sua loja</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="storeName">Nome da Loja</Label>
              <Input id="storeName" defaultValue="ZéDelivro" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="storeEmail">Email de Contato</Label>
              <Input id="storeEmail" type="email" defaultValue="contato@zedelivro.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="storePhone">Telefone</Label>
              <Input id="storePhone" defaultValue="(11) 99999-9999" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="storeAddress">Endereço</Label>
              <Textarea id="storeAddress" defaultValue="Rua das Flores, 123 - São Paulo, SP" />
            </div>
            <Button className="w-full">
              <Save className="h-4 w-4 mr-2" />
              Salvar Configurações
            </Button>
          </CardContent>
        </Card>

        {/* Configurações de Entrega */}
        <Card>
          <CardHeader>
            <CardTitle>Configurações de Entrega</CardTitle>
            <CardDescription>Configure as opções de entrega</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Entrega Gratuita</Label>
                <p className="text-sm text-muted-foreground">Oferecer entrega gratuita para pedidos acima de R$ 50</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Entrega Expressa</Label>
                <p className="text-sm text-muted-foreground">Oferecer entrega no mesmo dia</p>
              </div>
              <Switch />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deliveryTime">Prazo de Entrega (dias)</Label>
              <Input id="deliveryTime" type="number" defaultValue="3" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deliveryFee">Taxa de Entrega (R$)</Label>
              <Input id="deliveryFee" type="number" defaultValue="5.00" step="0.01" />
            </div>
          </CardContent>
        </Card>

        {/* Configurações de Notificação */}
        <Card>
          <CardHeader>
            <CardTitle>Notificações</CardTitle>
            <CardDescription>Configure como receber notificações</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Novos Pedidos</Label>
                <p className="text-sm text-muted-foreground">Receber notificação por email</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Atualizações de Status</Label>
                <p className="text-sm text-muted-foreground">Notificar sobre mudanças de status</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Relatórios Semanais</Label>
                <p className="text-sm text-muted-foreground">Receber relatórios por email</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Configurações de Segurança */}
        <Card>
          <CardHeader>
            <CardTitle>Segurança</CardTitle>
            <CardDescription>Gerencie a segurança da sua conta</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Senha Atual</Label>
              <Input id="currentPassword" type="password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="newPassword">Nova Senha</Label>
              <Input id="newPassword" type="password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmar Nova Senha</Label>
              <Input id="confirmPassword" type="password" />
            </div>
            <Button variant="outline" className="w-full">
              Alterar Senha
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}



