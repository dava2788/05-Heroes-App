import CustomJumbotron from "@/components/custom/CustomJumbotron";
import HeroStats from "@/heroes/componentes/HeroStats";
import SearchControls from "./ui/SearchControls";
import CustomBreadcrumbs from "@/components/custom/CustomBreadcrumbs";


export const SearchPage = () => {
    return (
        <>
            <CustomJumbotron title="SuperHero Search" description="Discover, explore, and manage your favorite superheroes and villains" />

            <CustomBreadcrumbs
                currentPage="Buscador de héroes"
            // breadcrumbs={[
            //     { label: 'Home1', to: '/' },
            //     { label: 'Home2', to: '/' },
            //     { label: 'Home3', to: '/' },
            // ]}
            />

            {/* Stats Dashboard */}
            <HeroStats />

            {/* Filter and search */}
            <SearchControls />


            <div>SearchPage</div>

        </>
    )
}
//For Arrow function export default is required
export default SearchPage;


// For Function declaration export default can be used directly
// export default function SearchPage() {
//   return (
//     <div>SearchPage</div>
//   )
// }
