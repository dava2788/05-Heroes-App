import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import CustomJumbotron from "@/components/custom/CustomJumbotron"
import HeroStats from "@/heroes/componentes/HeroStats"
import HeroGrid from "@/heroes/componentes/HeroGrid"
import { useState } from "react"
import CustomPagination from "@/components/custom/CustomPagination"
import CustomBreadcrumbs from "@/components/custom/CustomBreadcrumbs"




export default function HomePage() {
    const [activeTab, setActiveTab] = useState<'all' | 'favorites' | 'heroes' | 'villains'>('all');

    return (
        <>
            {/* Header */}
            <CustomJumbotron title="Superhero Universe" description="Discover, explore, and manage your favorite superheroes and villains" />

            <CustomBreadcrumbs currentPage="Super Héroes" />

            {/* Stats Dashboard */}
            <HeroStats />

            {/* Tabs */}
            <Tabs value={activeTab} className="mb-8">
                <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="all" onClick={() => setActiveTab('all')}>All Characters (16)</TabsTrigger>
                    <TabsTrigger value="favorites" className="flex items-center gap-2" onClick={() => setActiveTab('favorites')}>Favorites</TabsTrigger>
                    <TabsTrigger value="heroes" onClick={() => setActiveTab('heroes')}>Heroes</TabsTrigger>
                    <TabsTrigger value="villains" onClick={() => setActiveTab('villains')}>Villains</TabsTrigger>
                </TabsList>
                <TabsContent value={"all"}>
                    <h1>Todos los personajes</h1>
                    {/* Mostrar todos los personajes */}
                    <HeroGrid />
                </TabsContent>
                <TabsContent value={"favorites"}>
                    <h1>Favoritos</h1>
                    {/* Mostrar todos los personajes favorites */}
                    <HeroGrid />
                </TabsContent>
                <TabsContent value={"heroes"}>
                    <h1>Heroes</h1>
                    {/* Mostrar todos los personajes heroes */}
                    <HeroGrid />
                </TabsContent>
                <TabsContent value={"villains"}>
                    <h1>Villains</h1>
                    {/* Mostrar todos los personajes villains  */}
                    <HeroGrid />
                </TabsContent>
            </Tabs>



            {/* Pagination */}
            <CustomPagination totalPages={5} />
        </>
    )
}