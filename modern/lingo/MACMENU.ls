-- ===== member 247 [script] name='' spec=0003
on startMovie
  global start,gcutting,gdesandfulg,gmonopolar,gbiopolar,gpreset,gdispersive,gbiocontact,gburns,gdevices,gelectro,gunique,gfailure,gdirect,gcapacitive,gGeneral,gElectro2,gElecap,gUrology,gDerma,gPlume,gdisper,gbasic,gbiocontact,gother,gsafety,gDisperElec,gelecir,gohms,gana,gpreflow,geleccircuit,gheat,gresisheat,gheatgen,gbioheat,ghuman,gcurrentfre,gdemos,gcapat,gElecir2,gHeattran,gHumanNerve,guserpassword,guserfirstname,guserLastname,gWhatAesToRead,gUserName,gCarryPassword,gwaves,gvaraffect,gconvention,ghallexam,gbioexam,gORexam,gcontactquality
  
  section1
  section2
  section3
  
  --------------User Idenity ----------------
  put gUserName into field "NewName"
  set gUserName = field "NewName"
  put gWhatAesToRead into field "WhatAesToRead"
  set gWhatAesToRead = field "WhatAesToRead"
  put gCarryPassword into field "Password"
  set gCarryPassword = field "Password"
  --------------------------------------------
  
  put guserfirstname into member "guserfirstname"
  put guserLastname into member "guserLastname"
  put guserpassword into member "guserpassword"
  
  
  ----Area 3 the OR variables--------  
  
  put gcutting into member "gcutting"
  put gdesandfulg into member "gdesandfulg"
  put gmonopolar into member "gmonopolar"
  put gbiopolar into member "gbiopolar"
  put gpreset into member "gpreset"
  put gdispersive into member "gdispersive" 
  put gcontactquality into member "gcontactquality"
  put gburns into member "gburns"
  put gdevices into member "gdevices"
  put gelectro into member "gelectro"
  put gunique into member "gunique" 
  put gfailure into member "gfailure"
  put gdirect into member "gdirect"
  put gcapacitive into member "gcapacitive"
  put gGeneral into member "gGeneral"
  put gElectro2 into member "gElectro2"
  put gElecap into member "gElecap"
  put gUrology into member "gUrology"
  put gDerma into member "gDerma"
  put gPlume into member "gPlume"
  
  ----Area 2 the Biomed variables--------    
  put gwaves into member "gwaves"
  put gvaraffect into member "gvaraffect"
  put gconvention into member "gconvention"
  put gdisper into member "gdisper"
  put gbasic into member "gbasic"
  put gbiocontact into member "gbiocontact"
  put gother into member "gother"
  put gsafety into member "gsafety"
  put gDisperElec into member "gDisperElec"
  
  ----Area 1 the lecture hall variables--------   
  
  put gelecir into member "gelecir"
  put gohms into member "gohms"
  put gana into member "gana"
  put gpreflow into member "gpreflow"
  put geleccircuit into member "geleccircuit"
  put gheat into member "gheat"
  put gresisheat into member "gresisheat"
  put gheatgen into member "gheatgen"
  put gbioheat into member "gbioheat"
  put ghuman into member "ghuman"
  put gcurrentfre into member "gcurrentfre"
  put gdemos into member "gdemos"
  put gcapat into member "gcapat"
  put gElecir2 into member "gElecir2"
  put "gHeattran" into member "gHeattran"
  put "gHumanNerve" into member "gHumanNerve"
  
  -----------Exams---------------
  put ghallexam into member "ghallexam"
  put gbioexam into member "gbioexam"
  put gORexam into member "gORexam"
  ----------------------------------
  
  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 255
  
  repeat with i = 1 to 48
    set the visible of sprite i to TRUE
    puppetsprite i, FALSE
  end repeat
  
  
  repeat with zz = 17 to 40
    set the cursor of sprite (zz) to [the number of member "pointer", the number of member "pointer mask"]
    updatestage
  end repeat
end startmovie

-----------------------------------------------------------------------------------------------

on CME
  global gCME,gCME1,gCME2,gCME3
  set gCME = gCME1+gCME2+gCME3
  put gCME into field "gCME"
end
-----------------------------------------------------------------------

on Hallnavagation
  global gelecir,gohms,gana,gpreflow,geleccircuit,gheat,gresisheat,gheatgen,gbioheat,ghuman,gcurrentfre,gdemos,gcapat,gElecir2,gHeattran,gHumanNerve,ghallexam
  
  if gelecir = 2 then
    updatestage
  end if
  
  if gohms = 2 then
    set the picture of member "ohms" to the picture of member "ohmson"
    updatestage
  end if
  
  if gana = 2 then
    set the picture of member "ana" to the picture of member "anaon"
    updatestage
  end if
  
  if gpreflow = 2 then
    set the picture of member "preflow" to the picture of member "preflowon"
    updatestage
  end if
  
  if geleccircuit = 2 then
    set the picture of member "eleccircuit" to the picture of member "eleccircuiton"
    updatestage
  end if
  
  if gresisheat = 3 then
    set the picture of member "resisheat" to the picture of member "resisheaton"
    updatestage
  end if
  
  if gheatgen = 3 then
    set the picture of member "heatgen" to the picture of member "heatgenon"
    updatestage
  end if
  
  if gbioheat = 3 then
    set the picture of member "bioheat" to the picture of member "bioheaton"
    updatestage
  end if
  
  if ghuman = 3 then
    updatestage
  end if
  
  if gcurrentfre = 2 then
    set the picture of member "currentfre" to the picture of member "currentfreon"
    updatestage
  end if
  
  if gdemos = 2 then
    set the picture of member "demos" to the picture of member "demoson"
    updatestage
  end if
  
  if gcapat = 2 then
    set the picture of member "capat" to the picture of member "capaton"
    updatestage
  end if
  
  put gohms+gana+gpreflow+geleccircuit into field "gElecir2"
  set gElecir2 = field "gElecir2"
  if gElecir2 = 8 then
    set gElecir2 = 8
    set the picture of member "elecir" to the picture of member "eleciron"
    updatestage
  end if
  
  
  put gresisheat+gheatgen+gbioheat into field "gHeattran"
  set gHeattran = field "gHeattran"
  if gHeattran = 9 then
    set gHeattran = 9
    set the picture of member "heat" to the picture of member "heaton"
    updatestage
  end if
  
  put gcurrentfre+gdemos+gcapat into field "gHumanNerve"
  set gHumanNerve = field "gHumanNerve"
  if gHumanNerve = 6 then
    set gHumanNerve = 6
    set the picture of member "human" to the picture of member "humanon"
    updatestage
  end if
  
  if ghallexam = 1 then
    set the picture of member "hallexam" to the picture of member "hallexamon"
    updatestage
  end if
end Hallnavagation

-----------------------------------------------------------------------

on HALLUserStatsScript
  global gelecir,gohms,gana,gpreflow,geleccircuit,gheat,gresisheat,gheatgen,gbioheat,ghuman,gcurrentfre,gdemos,gcapat,gElecir2,gHeattran,gHumanNerve,ghallexam
  
  if line 31 of field "Userstats" = 2 then
    set gelecir = 2  
  else 
    set gelecir = line 31 of field "Userstats"
  end if
  
  if line 32 of field "Userstats" = 2 then
    set gohms = 2 
  else 
    set gohms = line 32 of field "Userstats"
  end if
  
  if line 33 of field "Userstats" = 2 then
    set gana = 2 
  else 
    set gana = line 33 of field "Userstats"
  end if
  
  if line 34 of field "Userstats" = 2 then
    set gpreflow = 2  
  else 
    set gpreflow = line 34 of field "Userstats"
  end if
  
  if line 35 of field "Userstats" = 2 then
    set geleccircuit = 2  
  else 
    set geleccircuit = line 35 of field "Userstats"
  end if
  
  if line 36 of field "Userstats" = 3 then
    set gresisheat = 3  
  else 
    set gresisheat = line 36 of field "Userstats"
  end if
  
  if line 37 of field "Userstats" = 3 then
    set gheatgen = 3  
  else 
    set gheatgen = line 37 of field "Userstats"
  end if
  
  if line 38 of field "Userstats" = 3 then
    set gbioheat = 3  
  else 
    set gbioheat = line 38 of field "Userstats"
  end if
  
  if line 39 of field "Userstats" = 2 then
    set gcurrentfre = 2  
  else 
    set gcurrentfre = line 39 of field "Userstats"
  end if
  
  if line 40 of field "Userstats" = 2 then
    set gdemos = 2 
  else 
    set gdemos = line 40 of field "Userstats"
  end if
  
  if line 41 of field "Userstats" = 2 then
    set gcapat = 2  
  else 
    set gcapat = line 41 of field "Userstats"
  end if
  
  if line 45 of field "Userstats" = 1 then
    set ghallexam = 1  
  else 
    set ghallexam  = line 45 of field "Userstats"
  end if
end HALLUserStatsScript

-----------------------------------------------------------------------------------------------

on LABnavagation
  global gbasic,gbiocontact,gother,gsafety,gDisperElec,gwaves,gvaraffect,gconvention,gEU,ginteractive,gLabExam
  
  --new--
  
  if gwaves = 2 then
    set the picture of member "waveforms" to the picture of member "waveformson"
    updatestage
  end if
  
  if gvaraffect = 2 then
    set the picture of member "varsibleasaffecting" to the picture of member "varsibleasaffectingon"
    updatestage
  end if
  
  if gconvention = 2 then
    set the picture of member "ccvoltage" to the picture of member "ccvoltageon"
    updatestage
  end if
  
  if gbasic = 2 then
    set the picture of member "basic" to the picture of member "basicon"
    updatestage
  end if
  
  if gbiocontact = 2 then
    set the picture of member "contact" to the picture of member "contacton"
    updatestage
  end if
  
  if gother = 2 then
    set the picture of member "other" to the picture of member "otheron"
    updatestage
  end if
  
  if gsafety = 2 then
    set the picture of member "safety" to the picture of member "safetyon"
    updatestage
  end if
  
  
  put gbasic+gbiocontact+gother into field "gDisperElec"
  set gDisperElec = field "gDisperElec"
  if gDisperElec = 6 then
    set gDisperElec = 6
    set the picture of member "disper" to the picture of member "disperon"
    updatestage
  end if
  
  put gwaves+gvaraffect+gconvention into field "gEU"
  set gEU = field "gEU"
  if gEU = 6 then
    set gEU = 6
    set the picture of member "unit" to the picture of member "uniton"
    updatestage
  end if
  
  if ginteractive = 1 then
    set the picture of member "interactive" to the picture of member "interactiveon"
    updatestage
  end if
  
  if gLabExam = 1 then
    set the picture of member "exam2" to the picture of member "exam2on"
    updatestage
  end if
end LABnavagation

------------------------------------------------------------------------

on LABUserStatsScript
  global gbasic,gbiocontact,gother,gsafety,gwaves,gvaraffect,gconvention,ginteractive,gLabExam
  
  if line 23 of field "Userstats" = 2 then
    set gwaves = 2  
  else 
    set gwaves = line 23 of field "Userstats"
  end if
  
  if line 24 of field "Userstats" = 2 then
    set gvaraffect = 2  
  else 
    set gvaraffect = line 24 of field "Userstats"
  end if
  
  if line 25 of field "Userstats" = 2 then
    set gconvention = 2  
  else 
    set gconvention = line 25 of field "Userstats"
  end if
  
  
  if line 26 of field "Userstats" = 2 then
    set gbasic = 2  
  else 
    set gbasic = line 26 of field "Userstats"
  end if
  
  if line 27 of field "Userstats" = 2 then
    set gbiocontact = 2  
  else 
    set gbiocontact = line 27 of field "Userstats"
  end if
  
  if line 28 of field "Userstats" = 2 then
    set gother = 2  
  else 
    set gother = line 28 of field "Userstats"
  end if
  
  if line 29 of field "Userstats" = 2 then
    set gsafety = 2  
  else 
    set gsafety = line 29 of field "Userstats"
  end if
  
  if line 43 of field "Userstats" = 1 then
    set ginteractive = 1
  else
    set ginteractive =  line 43 of field "Userstats"
  end if
  
  if line 46 of field "Userstats" = 1 then
    set gLabExam = 1
  else
    set gLabExam =  line 46 of field "Userstats"
  end if
  
end LABUserStatsScript

-----------------------------------------------------------------------------------------------

on readFromFileAesUserFile
  global gGetFile
  set gGetFile = field "WhatAesToRead"
  if objectP (myFile) then set myFile= 0
  set myFile = new(xtra "fileio")
  set Aes001=(gGetFile)
  if not voidP(Aes001) and not (Aes001= EMPTY) then
    openFile(myFile, Aes001, 1)
    if status (myFile) = 0 then
      set theFile = readFile(myFile)
      put empty into field "Userstats"
      put theFile into field "Userstats"
    end if
  end if
  closeFile(myFile)
  set myFile =0
end readFromFileAesUserFile

-----------------------------------------------------------------------------------------------

on ORnavagation
  global start,gcutting,gdesandfulg,gmonopolar,gbiopolar,gpreset,gdispersive,gcontactquality,gburns,gdevices,gelectro,gunique,gfailure,gdirect,gcapacitive,gGeneral,gElectro2,gElecap,gUrology,gDerma,gPlume,gORExam 
  
  if gcutting = 3 then
    set the picture of member "cut" to the picture of member "cuton"
    updatestage
  end if
  
  if gdesandfulg = 2 then
    set the picture of member "des" to the picture of member "deson"
    updatestage
  end if
  
  if gmonopolar = 2 then
    set the picture of member "mon" to the picture of member "monon"
    updatestage
  end if
  
  if gbiopolar = 4 then
    set the picture of member "bio" to the picture of member "bioon"
    updatestage
  end if
  -------------------------------------------------------
  if gpreset = 4 then
    set the picture of member "pre" to the picture of member "preon"
    updatestage
  end if
  
  if gdispersive = 5 then
    set the picture of member "dis" to the picture of member "dison"
    updatestage
  end if
  
  
  if gcontactquality = 2 then
    set the picture of member "con" to the picture of member "conon"
    updatestage
  end if
  
  if gburns = 2 then
    set the picture of member "alt" to the picture of member "alton"
    updatestage
  end if
  
  if gdevices = 6 then
    set the picture of member "inter" to the picture of member "interon"
    updatestage
  end if
  ---------------------------------------------------------------- 
  if gelectro = 2 then
    set the picture of member "elec" to the picture of member "elecon"
    updatestage
  end if
  
  if gunique = 2 then
    set the picture of member "uni" to the picture of member "union"
    updatestage
  end if
  
  if gfailure = 7 then
    set the picture of member "in" to the picture of member "inon"
    updatestage
  end if
  
  if gdirect = 3 then
    set the picture of member "dir" to the picture of member "diron"
    updatestage
  end if
  
  if gcapacitive = 6 then
    set the picture of member "cap" to the picture of member "capon"
    updatestage
  end if
  
  put gcutting+gdesandfulg+gmonopolar+gbiopolar into field "gGeneral"
  set gGeneral = field "gGeneral"
  if gGeneral = 11 then
    set gGeneral = 11
    set the picture of member "gen" to the picture of member "genon"
    updatestage
  end if
  
  -------------------------------------------------------------------
  put gpreset+gdispersive+gcontactquality+gburns+gdevices into field "gElectro2"
  set gElectro2 = field "gElectro2"
  if gElectro2 = 19 then
    set gElectro2 = 19
    set the picture of member "elemas" to the picture of member "elemason"
    updatestage
  end if
  ------------------------------------------------------------------
  put gelectro+gunique+gfailure+gdirect+gcapacitive into field "gElecap"
  set gElecap = field "gElecap"
  if gElecap = 20 then
    set gElecap = 20
    set the picture of member "elecap" to the picture of member "elecapon"
    updatestage
  end if
  
  
  if gUrology = 2 then
    set the picture of member "Urology" to the picture of member "Urologyon"
    updatestage
  end if
  
  if gDerma = 1 then
    set the picture of member "derma" to the picture of member "dermaon"
    updatestage
  end if
  
  if gPlume = 2 then
    set the picture of member "plume" to the picture of member "plumeon"
    updatestage
  end if
  
  if gORExam = 1 then
    set the picture of member "quiz3" to the picture of member "quiz3on"
    updatestage
  end if
  
  
end ORnavagation

------------------------------------------------------------------------

on ORUserStatsScript
  global gcutting,gdesandfulg,gmonopolar,gbiopolar,gpreset,gdispersive,gcontactquality,gburns,gdevices,gelectro,gunique,gfailure,gdirect,gcapacitive,gUrology,gDerma,gPlume,gORExam
  
  
  if line 5 of field "Userstats" = 3 then
    set gcutting = 3  
  else 
    set gcutting = line 5 of field "Userstats"
  end if
  
  if line 6 of field "Userstats" = 2 then
    set gdesandfulg = 2 
  else 
    set gdesandfulg = line 6 of field "Userstats"
  end if
  
  if line 7 of field "Userstats" = 2 then
    set gmonopolar = 2 
  else
    set gmonopolar = line 7 of field "Userstats"
  end if
  
  if line 8 of field "Userstats" = 4 then
    set gbiopolar = 4 
  else
    set gbiopolar = line 8 of field "Userstats"
  end if
  --------------------------------------------------------- 
  if line 9 of field "Userstats" = 4 then
    set gpreset = 4 
  else
    set gpreset = line 9 of field "Userstats"
  end if
  
  if line 10 of field "Userstats" = 5 then
    set gdispersive = 5
  else
    set gdispersive = line 10 of field "Userstats"
  end if
  
  if line 11 of field "Userstats" = 2 then
    set gcontactquality = 2 
  else
    set gcontactquality = line 11 of field "Userstats"
  end if
  
  if line 12 of field "Userstats" = 2 then
    set gburns = 2 
  else
    set gburns = line 12 of field "Userstats"
  end if
  
  if line 13 of field "Userstats" = 6 then
    set gdevices = 6 
  else
    set gdevices = line 13 of field "Userstats"
  end if
  -------------------------------------------------
  if line 14 of field "Userstats" = 1 then
    set gelectro = 1 
  else
    set gelectro = line 14 of field "Userstats"
  end if
  
  
  if line 15 of field "Userstats" = 2 then
    set gunique = 2
  else
    set gunique = line 15 of field "Userstats"
  end if
  
  
  if line 16 of field "Userstats" = 7 then
    set gfailure = 7 
  else
    set gfailure = line 16 of field "Userstats"
  end if
  
  
  if line 17 of field "Userstats" = 3 then
    set gdirect = 3 
  else
    set gdirect = line 17 of field "Userstats"
  end if
  
  
  if line 18 of field "Userstats" = 6 then
    set gcapacitive = 6 
  else
    set gcapacitive = line 18 of field "Userstats"
  end if
  
  
  if line 19 of field "Userstats" = 2 then
    set gUrology = 2 
  else
    set gUrology = line 19 of field "Userstats"
  end if
  
  
  if line 20 of field "Userstats" = 1 then
    set gDerma = 1 
  else
    set gDerma = line 20 of field "Userstats"
  end if
  
  
  if line 21 of field "Userstats" = 2 then
    set gPlume = 2 
  else
    set gPlume = line 21 of field "Userstats"
  end if
  
  
  if line 47 of field "Userstats" = 1 then
    set gORExam = 1 
  else
    set gORExam = line 47 of field "Userstats"
  end if
  
end ORUserStatsScript

-----------------------------------------------------------------------------------------------

on puppet
  pauseIt 48
  repeat with i = 48 to 48
    set the puppet of sprite (i) to false
    updatestage
  end repeat
end puppet

-----------------------------------------------------------------------------------------------

on puppet2
  playTheMovie 48
  repeat with i = 48 to 48
    set the puppet of sprite (i) to True
    updatestage
  end repeat
end puppet2

-----------------------------------------------------------------------------------------------

on pauseIt theDVSprite
  set the movieRate of sprite theDVSprite = 0
  updateStage
end

-----------------------------------------------------------------------------------------------

on playTheMovie theDVSprite
  set the movieRate of sprite theDVSprite = 1
  updateStage
end

-----------------------------------------------------------------------------------------------
-------------------------------------------------------------------------

on Hallrolloverdoor
  repeat with i= 11 to 11
    if rollOver (i) then
      set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
      go to frame 15
      abort
    end if
  end repeat
end rolloverdoor

on Biorolloverdoor
  repeat with i= 11 to 11
    if rollOver (i) then
      set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
      go to frame 25
      abort
    end if
  end repeat
end Biorolloverdoor

on ORrolloverdoor
  repeat with i= 11 to 11
    if rollOver (i) then
      set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
      go to frame 37
      abort
    end if
  end repeat
end ORrolloverdoor

-------------------------------------------------------------------------

on rolloverback
  repeat with j= 3 to 6
    if rollOver (j) then
      go marker (0)
    end if
  end repeat
end rolloverback

on rolloverback2
  repeat with j= 3 to 5
    if rollOver (j) then
      go marker (0)
    end if
  end repeat
end rolloverback2

-------------------------------------------------------------------------

on rolloverswitch
  if rollOver (11) then
    put the castnum of sprite 11 into variable
    set variable = variable + 1
    set var2 = variable +6
    repeat while rollOver (11)
      repeat with z = 11 to 11
        set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
      end repeat
      set the castnum of sprite 11 to variable
      set the castnum of sprite 45 to var2
      if the mouseDown then
        pauseIt 48
        puppet
        updatestage
        go frame 22
        abort
      end if
      updatestage
    end repeat
    set variable = variable - 1
    set the castnum of sprite 11 to variable
    set the castnum of sprite 45 to var2
    updatestage
  else
    nothing
  end if
  if rollOver (12) then
    put the castnum of sprite 12 into variable
    set variable = variable + 1
    set var1 = variable +3
    repeat while rollOver (12)
      repeat with z = 12 to 12
        set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
      end repeat
      set the castnum of sprite 12 to variable
      set the castnum of sprite 45 to var1
      if the mouseDown then
        pauseIt 48
        puppet
        updatestage
        go to frame 12
        abort
      end if
      updatestage
    end repeat
    set variable = variable - 1
    set the castnum of sprite 12 to variable
    set the castnum of sprite 45 to var1
    updatestage
  else
    nothing
  end if
  if rollOver (13) then
    put the castnum of sprite 13 into variable
    set variable = variable + 1
    repeat while rollOver (13)
      repeat with z = 13 to 13
        set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
      end repeat
      set the castnum of sprite 13 to variable
      if the mouseDown then
        pauseIt 48
        puppet
        go "exit"
        abort
      end if
      updatestage
    end repeat
    set variable = variable - 1
    set the castnum of sprite 13 to variable
    updatestage
  else
    nothing
  end if
  if rollOver (14) then
    put the castnum of sprite 14 into variable
    set variable = variable + 1
    set var3=variable +3
    repeat while rollOver (14)
      repeat with z = 14 to 14
        set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
      end repeat
      set the castnum of sprite 14 to variable
      set the castnum of sprite 45 to var3
      if the mouseDown then
        pauseIt 48
        puppet
        updatestage
        go frame 33
        abort
      end if
      updatestage
    end repeat
    set variable = variable - 1
    set the castnum of sprite 14 to variable
    set the castnum of sprite 45 to var3
    updatestage
  else
    nothing
  end if
end rolloverswitch

-------------------------------------------------------------------------

on Section1
  global gHumanNerve,ghallexam,gHeattran,gElecir2,gSection1.gCME1
  set gSection1 = gHumanNerve+ghallexam+gHeattran+gElecir2 
  put gSection1 into field "gsection1"
  if gSection1 = 24 then
    set the picture of member "section1" to the picture of member "section1on"
    set gCME1 = 1
    updatestage
  end if
end Section1

-----------------------------------------------------------------------------------------------

on section2
  global gDisperElec,gEU,ginteractive,gLabExam,gsafety,gCME2
  set gSection2 = gDisperElec+gEU+ginteractive+gLabExam+gsafety
  put gSection2 into field "gsection2"
  if gSection2 = 16 then
    set the picture of member "section2" to the picture of member "section2on"
    set gCME2 = 1
    updatestage
  end if
  --gDisperElec = 6--gEU = 6--ginteractive = 1 --gLabExam = 1---
  --gsafety= 2---
end Section2

-----------------------------------------------------------------------------------------------

on Section3
  global gGeneral,gElectro2,gElecap,gUrology,gPlume,gORExam,gCME3 
  set gSection3 = gGeneral+gElectro2+gElecap+gUrology+gPlume+gORExam 
  put gSection3 into field "gsection3"
  if gSection3 = 55 then
    set the picture of member "section3" to the picture of member "section3on"
    set gCME3 = 1
    updatestage
  end if
end Section3


-----------------------------------------------------------------------------------------------

on writeToFile
  global gUpdateUserAesFile
  set gUpdateUserAesFile = field "WhatAesToRead"
  if objectP(myFile) then set myFile = 0
  set Aes= gUpdateUserAesFile
  set theFile = the text of field "Userstats"
  set myFile = new(xtra "fileio")
  put the moviePath=Aes
  if the moviePath = ""then
    nothing
  else
    createFile( myFile, Aes)
    openFile( myFile, Aes,0)
    setfinderinfo( myfile, "TEXT ttxt")
    writeString( myFile, theFile)
  end if
  closeFile (myFile)
  set myFile = 0
end writeToFile

-----------------------------------------------------------------------

on writeHALLtoUserFile 
  global gelecir,gohms,gana,gpreflow,geleccircuit,gheat,gresisheat,gheatgen,gbioheat,ghuman,gcurrentfre,gdemos,gcapat,gElecir2,gHeattran,gHumanNerve,ghallexam,ginteractive,gCarryPassword
  put gCarryPassword into line 3 of field "Userstats" 
  put gelecir into line 31 of field "Userstats" 
  put gohms into line 32 of field "Userstats"  
  put gana into line 33 of field "Userstats" 
  put gpreflow into line 34 of field "Userstats" 
  put geleccircuit into line 35 of field "Userstats" 
  put gresisheat into line 36 of field "Userstats" 
  put gheatgen into line 37 of field "Userstats" 
  put gbioheat into line 38 of field "Userstats" 
  put gcurrentfre into line 39 of field "Userstats" 
  put gdemos into line 40 of field "Userstats" 
  put gcapat into line 41 of field "Userstats" 
  put ghallexam into line 45 of field "Userstats" 
end writeHALLtoUserFile 

-----------------------------------------------------------------------

on writeLABtoUserFile 
  global gwaves,gvaraffect,gconvention,gbasic,gbiocontact,gother,gsafety,ginteractive,gLabExam,gCarryPassword
  put gCarryPassword into line 3 of field "Userstats" 
  put gwaves into line 23 of field "Userstats" 
  put gvaraffect into line 24 of field "Userstats" 
  put gconvention into line 25 of field "Userstats" 
  put gbasic into line 26 of field "Userstats" 
  put gbiocontact into line 27 of field "Userstats" 
  put gother into line 28 of field "Userstats" 
  put gsafety into line 29 of field "Userstats" 
  put  ginteractive into line 43 of field "Userstats"
  put  gLabExam into line 46 of field "Userstats"
end writeLABtoUserFile 

-----------------------------------------------------------------------

on writeORtoUserFile 
  global gcutting,gdesandfulg,gmonopolar,gbiopolar,gpreset,gdispersive,gbiocontact,gburns,gdevices,gelectro,gunique,gfailure,gdirect,gcapacitive,gGeneral,gElectro2,gElecap,gUrology,gDerma,gPlume,gORExam,gcontactquality,gCarryPassword
  put gCarryPassword into line 3 of field "Userstats" 
  put gcutting into line 5 of field "Userstats" 
  put gdesandfulg into line 6 of field "Userstats" 
  put gmonopolar into line 7 of field "Userstats" 
  put gbiopolar into line 8 of field "Userstats" 
  put gpreset into line 9 of field "Userstats" 
  put gdispersive into line 10 of field "Userstats" 
  put gcontactquality into line 11 of field "Userstats" 
  put gburns into line 12 of field "Userstats" 
  put gdevices into line 13 of field "Userstats" 
  put gelectro into line 14 of field "Userstats" 
  put gunique into line 15 of field "Userstats" 
  put gfailure into line 16 of field "Userstats"
  put gdirect into line 17 of field "Userstats" 
  put gcapacitive into line 18 of field "Userstats"
  put gUrology into line 19 of field "Userstats" 
  put gDerma into line 20 of field "Userstats" 
  put gPlume into line 21 of field "Userstats"
  put gORExam into line 47 of field "Userstats"
end writeORtoUserFile 


-----------------------------------------------------------------------

-- ===== member 248 [script] name='' spec=0003
on hallhighlight
  if rollOver (27) then
    put the castnum of sprite 27 into variable
    set variable = variable + 1
    repeat while rollOver (27)
      set the castnum of sprite 27 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "lec4"
        go to "end1"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 27 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (28) then
    put the castnum of sprite 28 into variable
    set variable = variable + 1
    repeat while rollOver (28)
      set the castnum of sprite 28 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "lec8"
        go to "end1"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 28 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (29) then
    put the castnum of sprite 29 into variable
    set variable = variable + 1
    repeat while rollOver (29)
      set the castnum of sprite 29 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "lec13"
        go to "end1"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 29 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (30) then
    put the castnum of sprite 30 into variable
    set variable = variable + 1
    repeat while rollOver (30)
      set the castnum of sprite 30 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "lec19"
        go to "end1"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 30 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (34) then
    put the castnum of sprite 34 into variable
    set variable = variable + 1
    repeat while rollOver (34)
      set the castnum of sprite 34 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "lec26"
        go to "end1"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 34 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (35) then
    put the castnum of sprite 35 into variable
    set variable = variable + 1
    repeat while rollOver (35)
      set the castnum of sprite 35 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "lec28"
        go to "end1"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 35 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (36) then
    put the castnum of sprite 36 into variable
    set variable = variable + 1
    repeat while rollOver (36)
      set the castnum of sprite 36 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "lec33"
        go to "end1"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 36 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (40) then
    put the castnum of sprite 40 into variable
    set variable = variable + 1
    repeat while rollOver (40)
      set the castnum of sprite 40 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "lec37"
        go to "end1"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 40 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (41) then
    put the castnum of sprite 41 into variable
    set variable = variable + 1
    repeat while rollOver (41)
      set the castnum of sprite 41 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "lec41"
        go to "end1"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 41 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (42) then
    put the castnum of sprite 42 into variable
    set variable = variable + 1
    repeat while rollOver (42)
      set the castnum of sprite 42 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "lec43"
        go to "end1"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 42 to variable
    updatestage
  else
    nothing
  end if
  
end hallhighlight

---------------------------------------------------------------------

on biohighlight
  if rollOver (27) then
    put the castnum of sprite 27 into variable
    set variable = variable + 1
    repeat while rollOver (27)
      set the castnum of sprite 27 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "Bio1"
        go to "end2"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 27 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (28) then
    put the castnum of sprite 28 into variable
    set variable = variable + 1
    repeat while rollOver (28)
      set the castnum of sprite 28 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "Bio10"
        go to "end2"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 28 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (29) then
    put the castnum of sprite 29 into variable
    set variable = variable + 1
    repeat while rollOver (29)
      set the castnum of sprite 29 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "Bio15"
        go to "end2"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 29 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (34) then
    put the castnum of sprite 34 into variable
    set variable = variable + 1
    repeat while rollOver (34)
      set the castnum of sprite 34 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "Bio27"
        go to "end2"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 34 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (35) then
    put the castnum of sprite 35 into variable
    set variable = variable + 1
    repeat while rollOver (35)
      set the castnum of sprite 35 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "Bio34"
        go to "end2"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 35 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (36) then
    put the castnum of sprite 36 into variable
    set variable = variable + 1
    repeat while rollOver (36)
      set the castnum of sprite 36 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "Bio36"
        go to "end2"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 36 to variable
    updatestage
  else
    nothing
  end if
  
end biohighlight

------------------------------------------------------------------------

-- ===== member 249 [script] name='' spec=0003
on switchtextOR
  if rollOver (12) then
    put the castnum of sprite 12 into variable
    set variable = variable + 1
    repeat while rollOver (12)
      repeat with z = 12 to 12
        set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
      end repeat
      set the castnum of sprite (12) to variable 
      updatestage
      if the mouseDown then
        global gframe, gmovie
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "clin1"
        preload gmovie
        go to "end3"
        abort
      end if
      updatestage
    end repeat
    set variable = variable - 1 
    set the castnum of sprite 12 to variable
    updatestage
  else
    nothing
  end if
  if rollOver (13) then
    put the castnum of sprite 13 into variable
    set variable = variable + 1
    repeat while rollOver (13)
      repeat with z = 13 to 13
        set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
      end repeat
      set the castnum of sprite (13) to variable 
      updatestage
      if the mouseDown then
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "clin26"
        preload gmovie
        go to "end3"
        abort
      end if
      updatestage
    end repeat
    set variable = variable - 1
    set the castnum of sprite 13 to variable
    updatestage
  else
    nothing
  end if
  if rollOver (14) then
    put the castnum of sprite 14 into variable
    set variable = variable + 1
    repeat while rollOver (14)
      repeat with z = 14 to 14
        set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
      end repeat
      set the castnum of sprite (14) to variable 
      updatestage
      if the mouseDown then
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 36
        set gmovie = "clin63"
        preload gmovie
        go to "end3"
        abort
      end if
      updatestage
    end repeat
    set variable = variable - 1
    set the castnum of sprite 14 to variable
    updatestage
  else
    nothing
  end if
  if rollOver (15) then
    put the castnum of sprite 15 into variable
    set variable = variable + 1
    repeat while rollOver (15)
      repeat with z = 15 to 15
        set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
      end repeat
      set the castnum of sprite (15) to variable 
      updatestage
      if the mouseDown then
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "URO1"
        preload gmovie
        go to "end3"
        abort
      end if
      updatestage
    end repeat
    set variable = variable - 1 
    set the castnum of sprite 15 to variable
    updatestage
  else
    nothing
  end if
  if rollOver (16) then
    put the castnum of sprite 16 into variable
    set variable = variable + 1
    repeat while rollOver (16)
      repeat with z = 16 to 16
        set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
      end repeat
      set the castnum of sprite (16) to variable 
      updatestage
      if the mouseDown then
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "plume"
        preload gmovie
        go to "end3"
        abort
      end if
      updatestage
    end repeat
    set variable = variable - 1 
    set the castnum of sprite 16 to variable
    updatestage
  else
    nothing
  end if
  if rollOver (17) then
    put the castnum of sprite 17 into variable
    set variable = variable + 1
    repeat while rollOver (17)
      repeat with z = 17 to 17
        set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
      end repeat
      set the castnum of sprite (17) to variable 
      updatestage
      if the mouseDown then
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "quiz3"
        preload gmovie
        go to "end3"
        abort
      end if
      updatestage
    end repeat
    set variable = variable - 1 
    set the castnum of sprite 17 to variable
    updatestage
  else
    nothing
  end if
 
end switchtextOR

-- ===== member 250 [script] name='' spec=0003
on switchtextLab
  
  if rollOver (17) then
    put the castnum of sprite 17 into variable
    set variable = variable + 1
    repeat while rollOver (17)
      repeat with z = 17 to 17
        set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
      end repeat
      set the castnum of sprite (17) to variable 
      updatestage
      if the mouseDown then
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "Bio1"
        go to "end2"
        abort
      end if
      updatestage
    end repeat
    set variable = variable + 0 
    set the castnum of sprite 17 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (18) then
    put the castnum of sprite 18 into variable
    set variable = variable + 1
    repeat while rollOver (18)
      repeat with z = 18 to 18
        set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
      end repeat
      set the castnum of sprite (18) to variable 
      updatestage
      if the mouseDown then
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "Bio27"
        go to "end2"
        abort
      end if
      updatestage
    end repeat
    set variable = variable + 0 
    set the castnum of sprite 18 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (19) then
    put the castnum of sprite 19 into variable
    set variable = variable + 1
    repeat while rollOver (19)
      repeat with z = 19 to 19
        set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
      end repeat
      set the castnum of sprite (19) to variable 
      updatestage
      if the mouseDown then
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "Bio41"
        go to "end2"
        abort
      end if
      updatestage
    end repeat
    set variable = variable - 1 
    set the castnum of sprite 19 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (20) then
    put the castnum of sprite 20 into variable
    set variable = variable + 1
    repeat while rollOver (20)
      repeat with z = 20 to 20
        set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
      end repeat
      set the castnum of sprite (20) to variable 
      updatestage
      if the mouseDown then
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "Biomed"
        go to "end2"
        abort
      end if
      updatestage
    end repeat
    set variable = variable - 1 
    set the castnum of sprite 20 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (21) then
    put the castnum of sprite 21 into variable
    set variable = variable + 1
    repeat while rollOver (21)
      repeat with z = 21 to 21
        set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
      end repeat
      set the castnum of sprite (21) to variable 
      updatestage
      if the mouseDown then
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "quiz2"
        go to "end2"
        abort
      end if
      updatestage
    end repeat
    set variable = variable - 1 
    set the castnum of sprite 21 to variable
    updatestage
  else
    nothing
  end if
  
  
  
end switchtextLab

-- ===== member 251 [script] name='' spec=0003
on switchtextHall
  if rollOver (17) then
    put the castnum of sprite 17 into variable
    set variable = variable + 1
    repeat while rollOver (17)
      repeat with z = 17 to 17
        set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
      end repeat
      set the castnum of sprite (17) to variable 
      updatestage
      if the mouseDown then
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "lec1"
        go to "end1"
        abort
      end if
      updatestage
    end repeat
    set variable = variable + 0 
    set the castnum of sprite 17 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (18) then
    put the castnum of sprite 18 into variable
    set variable = variable + 1
    repeat while rollOver (18)
      repeat with z = 18 to 18
        set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
      end repeat
      set the castnum of sprite (18) to variable 
      updatestage
      if the mouseDown then
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "lec25"
        go to "end1"
        abort
        abort
      end if
      updatestage
    end repeat
    set variable = variable + 0 
    set the castnum of sprite 18 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (19) then
    put the castnum of sprite 19 into variable
    set variable = variable + 1
    repeat while rollOver (19)
      repeat with z = 19 to 19
        set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
      end repeat
      set the castnum of sprite (19) to variable 
      updatestage
      if the mouseDown then
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "lec35"
        go to "end1"
        abort
      end if
      updatestage
    end repeat
    set variable = variable + 0 
    set the castnum of sprite 19 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (20) then
    put the castnum of sprite 20 into variable
    set variable = variable + 1
    repeat while rollOver (20)
      repeat with z = 20 to 20
        set the cursor of sprite (z) to [the number of member "pointer", the number of member "pointer mask"]
      end repeat
      set the castnum of sprite (20) to variable 
      updatestage
      if the mouseDown then
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "quiz"
        go to "end1"
        abort
      end if
      updatestage
    end repeat
    set variable = variable + 0 
    set the castnum of sprite 20 to variable
    updatestage
  else
    nothing
  end if
end

-- ===== member 252 [script] name='' spec=0003
on ORhighlight
  if rollOver (22) then
    put the castnum of sprite 22 into variable
    set variable = variable + 1
    repeat while rollOver (22)
      set the cursor of sprite (22) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 22 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 35
        set gmovie = "clin1"
        go to "end3"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 22 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (23) then
    put the castnum of sprite 23 into variable
    set variable = variable + 1
    repeat while rollOver (23)
      set the cursor of sprite (23) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 23 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "clin7"
        go to "end3"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 23 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (24) then
    put the castnum of sprite 24 into variable
    set variable = variable + 1
    repeat while rollOver (24)
      set the cursor of sprite (24) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 24 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "clin14"
        go to "end3"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 24 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (25) then
    put the castnum of sprite 25 into variable
    set variable = variable + 1
    repeat while rollOver (25)
      set the cursor of sprite (25) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 25 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "clin17"
        go to "end3"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 25 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (31) then
    put the castnum of sprite 31 into variable
    set variable = variable + 1
    repeat while rollOver (31)
      set the cursor of sprite (31) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 31 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "clin26"
        go to "end3"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 31 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (32) then
    put the castnum of sprite 32 into variable
    set variable = variable + 1
    repeat while rollOver (32)
      set the cursor of sprite (32) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 32 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "clin32"
        go to "end3"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 32 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (33) then
    put the castnum of sprite 33 into variable
    set variable = variable + 1
    repeat while rollOver (33)
      set the cursor of sprite (33) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 33 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "clin46"
        go to "end3"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 33 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (34) then
    put the castnum of sprite 34 into variable
    set variable = variable + 1
    repeat while rollOver (34)
      set the cursor of sprite (34) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 34 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "clin49"
        go to "end3"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 34 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (35) then
    put the castnum of sprite 35 into variable
    set variable = variable + 1
    repeat while rollOver (35)
      set the cursor of sprite (35) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 35 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "clin53"
        go to "end3"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 35 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (41) then
    put the castnum of sprite 41 into variable
    set variable = variable + 1
    repeat while rollOver (41)
      set the cursor of sprite (41) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 41 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 2
        set gmovie = "clin64"
        go to "end3"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 41 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (42) then
    put the castnum of sprite 42 into variable
    set variable = variable + 1
    repeat while rollOver (42)
      set the cursor of sprite (42) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 42 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 3
        set gmovie = "clin67"
        go to "end3"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 42 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (43) then
    put the castnum of sprite 43 into variable
    set variable = variable + 1
    repeat while rollOver (43)
      set the cursor of sprite (43) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 43 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "clin68"
        go to "end3"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 43 to variable
    updatestage
  else
    nothing
  end if
  
  
  if rollOver (44) then
    put the castnum of sprite 44 into variable
    set variable = variable + 1
    repeat while rollOver (44)
      set the cursor of sprite (44) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 44 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "clin81"
        go to "end3"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 44 to variable
    updatestage
  else
    nothing
  end if
  
  if rollOver (45) then
    put the castnum of sprite 45 into variable
    set variable = variable + 1
    repeat while rollOver (45)
      set the cursor of sprite (45) to [the number of member "pointer", the number of member "pointer mask"]
      set the castnum of sprite 45 to variable
      if the mouseDown then
        repeat while the stillDown
          nothing
        end repeat
        global gmovie, gframe
        Sound fadeOut 2, 300
        set gframe = 1
        set gmovie = "clin87"
        go to "end3"
        abort
      end if
      updatestage 
    end repeat
    set variable = variable - 1
    set the castnum of sprite 45 to variable
    updatestage
  else
    nothing
  end if
end ORhighlight

-- ===== member 253 [script] name='' spec=0001
on exitFrame
  section1
  updatestage
  go to frame 14
end

-- ===== member 254 [script] name='' spec=0001
on exitFrame
  go to frame 7
end

-- ===== member 255 [script] name='' spec=0001
on exitFrame
  global gmovie, gframe
  preload gmovie
  go to frame gframe of movie gmovie
end

-- ===== member 256 [script] name='' spec=0001
on exitframe
  rolloverswitch
  go the frame
end

-- ===== member 257 [script] name='' spec=0001
on exitFrame
  Hallrolloverdoor
  go the frame
end

-- ===== member 258 [script] name='' spec=0001
on exitFrame
  Biohighlight
  switchtextLab
  rolloverback
  go the frame
end

-- ===== member 259 [script] name='' spec=0001
on exitFrame
  readFromFileAesUserFile
  writeORtoUserFile 
  writeToFile
  ORnavagation
end

-- ===== member 260 [script] name='' spec=0001
on exitFrame
  ORUserStatsScript
  ORnavagation
  Section3
  HALLUserStatsScript
  Hallnavagation
  Section1
  LABUserStatsScript
  LABnavagation
  Section2
  updatestage
  CME
  continue
end

-- ===== member 261 [script] name='' spec=0001
on exitFrame
  Hallhighlight
  switchtextHall
  rolloverback
  go the frame
end

-- ===== member 262 [script] name='' spec=0001
on exitFrame
  puppet2
end

-- ===== member 263 [script] name='' spec=0001
on exitFrame
  global gUserName,gWhatAesToRead
  put gUserName into field "NewName"
  set gUserName = field "NewName"
  put gWhatAesToRead into field "WhatAesToRead"
  set gWhatAesToRead = field "WhatAesToRead"
  if line 3 of field "UserStats" = "Browsing No CME" then
    put "" into field "UserStats"
    put field "Reset" into field "UserStats"
    writeToFile
  end if
  go to frame 1 of movie "macquit"
end

-- ===== member 264 [script] name='' spec=0001
on mouseUp
  global gmovie, gframe
  Sound fadeOut 2, 300
  set gframe = 1
  set gmovie = "Bio15"
  go to "end2"
end

-- ===== member 265 [script] name='' spec=0001
on exitFrame
  Biorolloverdoor
  updatestage
  go the frame
end

-- ===== member 266 [script] name='' spec=0001
on exitFrame
  ORrolloverdoor
  go the frame
end

-- ===== member 267 [script] name='' spec=0001
on exitFrame
  global gCME,gCME1,gCME2,gCME3
  if field "gsection1" = 24 then
    set gCME1 = 1
  end if
  
  if field "gsection2" = 16 then
    set gCME2 = 1
  end if
  
  if field "gsection3" = 55 then
    set gCME3 = 1
  end if
  set gCME = gCME1+gCME2+gCME3
  put gCME into field "gCME"
end

-- ===== member 268 [script] name='' spec=0001
on mouseUp
  global gmovie, gframe
  Sound fadeOut 2, 300
  set gframe = 1
  set gmovie = "bipolar"
  preload gmovie
  go to "end3"
end

-- ===== member 269 [script] name='' spec=0001
on exitFrame
  readFromFileAesUserFile
  writeHALLtoUserFile 
  writeToFile
  Hallnavagation
  abort
end

-- ===== member 270 [script] name='' spec=0001
on exitFrame
  go to frame 35
end

-- ===== member 271 [script] name='' spec=0001
on exitFrame
  readFromFileAesUserFile
end

-- ===== member 272 [script] name='' spec=0001
on exitFrame
  rolloverback2
  ORhighlight
  switchtextOR
  updatestage
  go the frame
end

-- ===== member 273 [script] name='' spec=0001
on exitFrame
  readFromFileAesUserFile
  writeLABtoUserFile 
  writeToFile
  LABnavagation
end

-- ===== member 274 [script] name='' spec=0001
on mousedown
  go "menu"
end

-- ===== member 275 [script] name='' spec=0001
on exitFrame
  writeHALLtoUserFile 
  writeLABtoUserFile 
  writeORtoUserFile 
  Hallnavagation
  section1
  writeToFile
  updatestage
end

-- ===== member 276 [script] name='' spec=0001
on exitFrame
  writeHALLtoUserFile 
  writeLABtoUserFile 
  writeORtoUserFile 
  LABnavagation
  section2
  writeToFile
  updatestage
end

-- ===== member 277 [script] name='' spec=0001
on exitFrame
  writeHALLtoUserFile 
  writeLABtoUserFile 
  writeORtoUserFile 
  ORnavagation
  section3
  writeToFile
  updatestage
end

-- ===== member 278 [script] name='' spec=0001
on exitFrame
  readFromFileAesUserFile
  go to frame 14
end

-- ===== member 279 [script] name='' spec=0001
on exitFrame
  readFromFileAesUserFile
  go to frame 24
end

-- ===== member 280 [script] name='' spec=0001
on exitFrame
  readFromFileAesUserFile
  go to frame 36
end

