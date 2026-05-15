import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { 
  ChevronLeft, 
  Printer, 
  User as UserIcon, 
  BookOpen,
  GraduationCap
} from "lucide-react";
import type { AppDispatch, RootState } from "../Redux";
import { fetchNotesByEtudiant, selectNotes, selectNotesLoading } from "../Redux/slices/notesSlice";
import { fetchMatieres } from "../Redux/slices/matiereSlice";
import { fetchEtudiants } from "../Redux/slices/etudiantsSlice";

const BulletinP = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const etudiant = useSelector((state: RootState) => 
    state.etudiants.etudiants.find(e => e.id_etudiant === Number(id))
  );
  const notes = useSelector(selectNotes);
  const matieres = useSelector((state: RootState) => state.matieres.matieres);
  const loading = useSelector(selectNotesLoading);

  const [semestre, setSemestre] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      dispatch(fetchNotesByEtudiant(Number(id)));
      dispatch(fetchMatieres());
      dispatch(fetchEtudiants());
    }
  }, [id, dispatch]);

    // Filtrage et Calculs
  const notesFiltrees = notes.filter(n => String(n.semestre) === semestre);

  const detailBulletin = matieres.map(m => {
    const notesMatiere = notesFiltrees.filter(n => n.id_matiere === m.id_matiere);
    
        // Calcul Moyenne de la matière : (Note * CoeffNote) / Somme CoeffsNote
    const sommePoints = notesMatiere.reduce((acc, curr) => acc + (curr.note * curr.coefficientN), 0);
    const sommeCoeffsN = notesMatiere.reduce((acc, curr) => acc + curr.coefficientN, 0);
    const moyenneVingt = sommeCoeffsN > 0 ? (sommePoints / sommeCoeffsN) : 0;
    const pointsPonderes = moyenneVingt * (m.coefficientM || 1);

    return {
      ...m,
      notesBrutes: notesMatiere,
      moyenneVingt: moyenneVingt.toFixed(2),
      pointsPonderes: pointsPonderes.toFixed(2)
    };
  });

  // Calcul du nombre de colonnes de notes nécessaires (Max notes)
  const maxNotes = Math.max(...detailBulletin.map(m => m.notesBrutes.length), 1);
  const colonnesNotes = Array.from({ length: maxNotes }, (_, i) => i + 1);


    // Calcul Moyenne Générale du Semestre
  const totalPoints = detailBulletin.reduce((acc, d) => acc + parseFloat(d.pointsPonderes), 0);
  const totalCoeffsM = matieres.reduce((acc, m) => acc + (m.coefficientM || 1), 0);
  const moyenneGenerale = totalCoeffsM > 0 ? (totalPoints / totalCoeffsM).toFixed(2) : "0.00";

  if (loading && notes.length === 0) return <div className="p-20 text-center text-white">Chargement...</div>;

  return (
    <div className="p-6 max-w-[95%] mx-auto space-y-8 print:p-0 print:max-w-full">
      {/* Header Navigation */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-800/50 p-6 rounded-3xl border border-slate-700 print:hidden">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
          <ChevronLeft size={20} /> Retour
        </button>
        
         <div className="flex bg-slate-900 p-1.5 rounded-2xl border border-slate-700">
          {["1", "2", "3"].map((s) => (
            <button
              key={s}
              onClick={() => setSemestre(s)}
              className={`px-8 py-2.5 rounded-xl font-black text-sm transition-all ${
                semestre === s ? "bg-blue-600 text-white shadow-lg shadow-blue-900/50" : "text-slate-500 hover:text-slate-300"
              }`}
            >
              Semestre {s}
            </button>
          ))}
        </div>

        <button onClick={() => window.print()} className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 text-white rounded-xl font-bold">
          <Printer size={18} /> Imprimer
        </button>
      </div>

      {semestre && (
        <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-700">
           {/* Carte Identité */}
          <div className="bg-slate-800 border border-slate-700 rounded-[32px] p-8 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
              <GraduationCap size={150} />
            </div>
            <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
              <div className="w-24 h-24 bg-blue-600 rounded-3xl flex items-center justify-center text-white text-4xl shadow-inner border-4 border-blue-500/30">
                <UserIcon size={48} />
              </div>
              <div className="space-y-1">
                <h1 className="text-4xl font-black text-white uppercase tracking-tight">
                  {etudiant?.nomE} <span className="text-blue-500">{etudiant?.prenomE}</span>
                </h1>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm font-medium">
                  <span className="text-slate-400 bg-slate-900/50 px-3 py-1 rounded-full border border-slate-700">Semestre {semestre}</span>
                  <span className="text-slate-400 bg-slate-900/50 px-3 py-1 rounded-full border border-slate-700 underline decoration-blue-500/50 underline-offset-4">Matricule: {id?.padStart(5, '0')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tableau Style Relevé Officiel */}
          <div className="bg-slate-900 border border-slate-700 rounded-[32px] overflow-hidden shadow-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-800 text-slate-400 text-[10px] uppercase font-black tracking-widest border-b border-slate-700">
                  <th className="px-6 py-5 border-r border-slate-700">Matière</th>
                  {/* Colonnes dynamiques pour les notes */}
                  {colonnesNotes.map(n => (
                    <th key={n} className="px-2 py-5 text-center border-r border-slate-700 w-20">Note {n}</th>
                  ))}
                  <th className="px-4 py-5 text-center border-r border-slate-700 w-20">Coeff M.</th>
                  <th className="px-6 py-5 text-center border-r border-slate-700 w-24">Moyenne</th>
                  <th className="px-6 py-5 text-right w-32">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {detailBulletin.map((item) => (
                  <tr key={item.id_matiere} className="hover:bg-blue-500/5 transition-all">
                    <td className="px-6 py-4 border-r border-slate-800">
                      <div className="flex items-center gap-3">
                        <BookOpen size={14} className="text-blue-500" />
                        <span className="text-white font-bold">{item.nomM}</span>
                      </div>
                    </td>

                    {/* Affichage des notes + tirets vides */}
                    {colonnesNotes.map((_, idx) => {
                      const noteObj = item.notesBrutes[idx];
                      return (
                        <td key={idx} className="px-2 py-4 text-center border-r border-slate-800">
                          {noteObj ? (
                            <div className="flex flex-col">
                              <span className="text-white font-black">{noteObj.note}</span>
                              <span className="text-[9px] text-slate-500 font-bold italic">x{noteObj.coefficientN}</span>
                            </div>
                          ) : (
                            <span className="text-slate-700">-</span>
                          )}
                        </td>
                      );
                    })}

                    <td className="px-4 py-4 text-center border-r border-slate-800 font-mono text-slate-500">{item.coefficientM || 1}</td>
                    <td className="px-6 py-4 text-center border-r border-slate-800">
                      <span className={`font-black ${Number(item.moyenneVingt) >= 10 ? 'text-emerald-400' : 'text-red-400'}`}>
                        {item.moyenneVingt}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-black text-blue-400">{item.pointsPonderes}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-slate-800/50">
                <tr className="border-t-2 border-slate-700">
                  <td colSpan={1 + maxNotes} className="px-8 py-8 text-right font-bold text-slate-500 uppercase text-xs">
                    Moyenne Générale du Semestre
                  </td>
                  <td colSpan={3} className="px-8 py-8 text-right">
                    <div className="flex flex-col items-end gap-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-black text-white tabular-nums">{moyenneGenerale}</span>
                        <span className="text-xl font-bold text-blue-500">/20</span>
                      </div>
                      <div className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${Number(moyenneGenerale) >= 10 ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'}`}>
                        {Number(moyenneGenerale) >= 10 ? 'Admis' : 'Échec'}
                      </div>
                    </div>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default BulletinP;