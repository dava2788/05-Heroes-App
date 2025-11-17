import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../ui/button";


interface Props {
    totalPages: number;
}

export default function CustomPagination({ totalPages }: Props) {
    const page = 1 as number;
    return (
        <div className="flex items-center justify-center space-x-2">
            <Button variant="outline" size="sm" disabled={page === 1}>
                <ChevronLeft className="h-4 w-4" />
                Anteriores
            </Button>

            {
                Array.from({ length: totalPages }).map((_, index) => (
                    <Button variant={page === index + 1 ? 'default' : 'outline'} key={index} size="sm">
                        {index + 1}
                    </Button>
                ))
            }

            {/* <Button variant="outline" size="sm">
        2
      </Button> */}
            {/* 
      <Button variant="ghost" size="sm" disabled>
        <MoreHorizontal className="h-4 w-4" />
      </Button> */}

            <Button variant="outline" size="sm" disabled={page === totalPages}>
                Siguientes
                <ChevronRight className="h-4 w-4" />
            </Button>
        </div>
    );
}
