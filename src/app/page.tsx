'use client'

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { type ChartConfig, ChartContainer } from "@/components/ui/chart";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Mail, Phone, CircleDollarSign, CircleUser, House, ArrowRight, UsersRound, ChevronsUpDown, Star} from 'lucide-react'
import { useState } from "react";
import { Bar, BarChart } from "recharts";
import { FaRegFileWord, FaRegFileExcel  } from "react-icons/fa6";
import { FaRegFilePdf } from "react-icons/fa";
import { Input } from "@/components/ui/input";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Home() {
  const [date, setDate] = useState<Date | undefined>(new Date())

  const chartData = [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ]
   
  // const chartConfig = {
  //   desktop: {
  //     label: "Desktop",
  //     color: "#2563eb",
  //   },
  //   mobile: {
  //     label: "Mobile",
  //     color: "#60a5fa",
  //   },
  // } satisfies ChartConfig

  const chartConfig = {
    desktop: {
      label: "Desktop",
      color: "hsl(var(--chart-1))",
    },
    mobile: {
      label: "Mobile",
      color: "hsl(var(--chart-2))",
    },
  } satisfies ChartConfig

  return (
    <div className="h-screen bg-background max-w-screen-xl mx-auto">
      <div className="w-full border-b border-border flex justify-between items-center p-4">
        <div className="flex gap-4 items-end">
          <h1 className="text-2xl font-bold">Cockpit</h1>
          <DropdownMenu>
            <DropdownMenuTrigger className="border-b border-border flex w-[320px] items-center gap-2 rounded p-1 text-sm font-medium outine-none focus-visible:ring-2 focus-visible:ring-primary">
              <span className="text-muted-foreground">Selecione um cliente</span>
              <ChevronsUpDown className="ml-auto size-4 text-muted-foreground"/>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              alignOffset={0}
              sideOffset={8}
              className="w-[320px]"
            >
              <DropdownMenuGroup className="px-2">
                <DropdownMenuLabel className="text-muted-foreground">
                  Filtrar
                </DropdownMenuLabel>
                <Input placeholder="Pesquisar..." className="w-full" />

                <DropdownMenuSeparator />

                <ScrollArea className="max-h-[400px]">
                
                <DropdownMenuItem>
                  <span className="pl-2">1 - Diesat</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span className="pl-2">3 - Batista</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span className="pl-2">10 - Asteca Contabilidade</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span className="pl-2">29 - Servidores de São Paulo</span>
                </DropdownMenuItem>

                </ScrollArea>
              </DropdownMenuGroup>
             </DropdownMenuContent> 
          </DropdownMenu>
        </div>
        <div className="flex gap-4 items-center">
          <div className="flex flex-col align-middle">
            <Label className="text-sm font-medium">Cauê Nishijima</Label>
            <Label className="text-xs text-muted-foreground">caue@astecainforma.com.br</Label>
          </div>
          <Avatar  className="size-10">
            <AvatarImage src="https://github.com/cauenishijima.png" alt="@shadcn"/>
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </div>
      </div>

      <div className="flex justify-center">
        <h2 className="text-2xl font-bold p-2">Asteca Contabilidade (10)</h2>
      </div>

      <div className="grid grid-cols-10 p-4 gap-4 max-w-screen-xl mx-auto">
          
        <div className="col-span-3 space-y-4">
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="flex gap-2 items-center">
                <House />
                Endereço
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col text-sm">
                <p>Rua Dr.Costa Júnior - 241</p>  
                <p>Água Branca - São Paulo/SP</p>  
                <p>05010-000</p>
              </div>  
            </CardContent>
          </Card>

          <Card className="w-full">
            <CardHeader>
              <CardTitle className="flex gap-2 items-center">
                <CircleUser />
                Contatos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Carousel className="mx-10">
                <CarouselContent>
                  <CarouselItem>
                    <div className="flex flex-col gap-2 text-sm">
                      <p className="font-bold text-wrap flex items-center gap-2">Carmen Nishijima (Diretora) <Star size={16} fill="#F59E0B" color="transparent"/></p>  
                      <span className="flex gap-2 items-center text-wrap"><Mail size={16} />carmen@astecainforma.com.br</span>
                      <span className="flex gap-2 items-center text-wrap"><Phone size={16} /> (11) 3673-4855</span>
                    </div> 
                  </CarouselItem>
                  <CarouselItem>
                    <div className="flex flex-col gap-2 text-sm">
                      <p className="font-medium">José Augusto (Fundador)</p>  
                      <span className="flex gap-2 items-center"><Mail size={16} />carmen@astecainforma.com.br</span>
                      <span className="flex gap-2 items-center"><Phone size={16} /> (11) 3673-4855</span>
                    </div>  
                  </CarouselItem>
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </CardContent>
          </Card>

          <Card className="w-full">
            <CardHeader>
              <CardTitle className="flex gap-2 items-center"> <CircleDollarSign/>Honorários</CardTitle>
              <CardDescription>Último reajuste: set/2024</CardDescription>
            </CardHeader>

            <CardContent>
              <div className="flex justify-between text-sm">
                <p className="flex gap-2 items-center">
                  <ArrowRight size={12}/>
                  Contabilidade
                </p>
                <span className="font-medium leading-relaxed">R$3.251,22</span>
              </div>
              <div className="flex justify-between text-sm">
              <p className="flex gap-2 items-center">
              <ArrowRight size={12}/>Folha de Pagamento</p>
                <span className="font-medium leading-relaxed">R$1.089,72</span>
              </div>
              <div className="flex justify-between text-sm">
              <p className="flex gap-2 items-center">
              <ArrowRight size={12}/>T.I. - Sistema</p>
                <span className="font-medium leading-relaxed">R$300,00</span>
              </div>
              <div className="flex justify-between text-sm">
              <p className="flex gap-2 items-center">
              <ArrowRight size={12}/>Fiscal</p>
                <span className="font-medium leading-relaxed">R$890,21</span>
              </div>
            </CardContent>
            <Separator className="mb-2 -mt-4 "/>
            <CardFooter>
              <div className="w-full flex justify-between text-sm">
                <p>TOTAL</p>
                <span className="font-bold">R$ 5.531,15</span>
              </div>
            </CardFooter>
          </Card>

          <Card className="w-full">
            <CardHeader>
              <CardTitle className="flex gap-2 items-center">
                <UsersRound />
                Colaboradores
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between text-sm">
                <p className="flex gap-2 items-center">
                  <ArrowRight size={12}/>
                  Contabilidade
                </p>
                <span className="font-medium">Marcello</span>
              </div> 
              <div className="flex justify-between text-sm">
                <p className="flex gap-2 items-center">
                  <ArrowRight size={12}/>
                  Dep.Pessoal
                </p>
                <span className="font-medium">Joana</span>
              </div> 
              <div className="flex justify-between text-sm">
                <p className="flex gap-2 items-center">
                  <ArrowRight size={12}/>
                  Fiscal
                </p>
                <span className="font-medium">Daniele</span>
              </div> 
            </CardContent>
          </Card>
        </div>

        <div className="col-span-4 space-y-4">
          <div className="flex gap-4">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Último Fechamento</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <p className="text-3xl font-bold">2022</p>
              </CardContent>
            </Card>
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Contabilidade em</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <p className="text-3xl font-bold">jun/23</p>
              </CardContent>
            </Card>
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Média lançamentos</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <p className="text-3xl font-bold">251</p>
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Estatísticas</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                <BarChart accessibilityLayer data={chartData}>
                  <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
                  <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Faturamento</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Referencia</TableHead>
                    <TableHead>Vencto</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>out/2024</TableCell>
                    <TableCell>15/11/2024</TableCell>
                    <TableCell>R$ 4.540,43</TableCell>
                    <TableCell className="text-destructive font-medium">Em aberto</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>set/2024</TableCell>
                    <TableCell>15/10/2024</TableCell>
                    <TableCell>R$ 4.540,43</TableCell>
                    <TableCell  className="text-yellow-600 dark:text-yellow-400 font-medium">Vencido</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>ago/2024</TableCell>
                    <TableCell>15/09/2024</TableCell>
                    <TableCell>R$ 4.540,43</TableCell>
                    <TableCell className="text-emerald-600 dark:text-emerald-400 font-medium">Pago</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>jul/2024</TableCell>
                    <TableCell>15/08/2024</TableCell>
                    <TableCell>R$ 4.540,43</TableCell>
                    <TableCell className="text-emerald-600 dark:text-emerald-400 font-medium">Pago</TableCell>
                  </TableRow>
                </TableBody> 
              </Table>
              
            </CardContent>
          </Card>
        </div>

        <div className="col-span-3 space-y-4">


          <Tabs>
            <TabsList className="w-full ">
              <TabsTrigger value="agenda">Agenda</TabsTrigger>
              <TabsTrigger value="ordens">Ordens de serviços</TabsTrigger>
              <TabsTrigger value="observacoes">Observações</TabsTrigger>
            </TabsList>

                <TabsContent value="agenda">
                  <Card className="min-h-[340px] flex justify-center items-center">
                    <CardContent>
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="rounded-md border"
                      />
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="ordens">
                </TabsContent>

                <TabsContent value="observacoes" >
                  <Textarea placeholder="Observações" className="min-h-[340px] resize-none" />
                </TabsContent>



          </Tabs>
    

          <Card>
            <CardHeader className="space-y-4">
              <CardTitle>Documentos</CardTitle>
              <Input placeholder="Pesquisar"/>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col gap-2">
                  <p className="flex items-center gap-2 text-sm ">
                    <FaRegFilePdf size={18} className="text-red-800"/>
                    Contrato Assinado.pdf
                  </p>
                  <p className="flex items-center gap-2 text-sm">
                    <FaRegFilePdf size={18} className="text-red-800"/>
                    Folha de pagamento 10-2024.pdf
                  </p>

                  <p className="flex items-center gap-2 text-sm">
                    <FaRegFileWord size={18} className="text-blue-800"/>
                    Ficha de consentimento.docx
                  </p>

                  <p className="flex items-center gap-2 text-sm">
                    <FaRegFileExcel size={18} className="text-green-800"/>
                    Controle.xlsx
                  </p>

                  <p className="flex items-center gap-2 text-sm">
                    <FaRegFileExcel size={18} className="text-green-800"/>
                    Importação provisão 09-2024.xlsx
                  </p>

                  <p className="flex items-center gap-2 text-sm">
                    <FaRegFilePdf size={18} className="text-red-800"/>
                    Folha de pagamento 10-2024.pdf
                  </p>

                  <p className="flex items-center gap-2 text-sm">
                    <FaRegFilePdf size={18} className="text-red-800"/>
                    Rescisão Alexandre.pdf
                  </p>
                </div>
            </CardContent>
            <CardFooter>
              <Pagination>
                <PaginationContent>
                <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">3</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
                </PaginationContent>
              </Pagination>
            </CardFooter>
          </Card>

        </div>

      </div>

   </div>
  );
}
